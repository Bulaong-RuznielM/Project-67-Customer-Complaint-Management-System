/* ============================================================
   Miniature relational database over localStorage
   - primary keys, unique constraints, secondary indexes
   - monotonic sequences
   - transactions with rollback
   - debounced snapshot persistence
   ============================================================ */

(function (global) {
  'use strict';

  const CCMS = (global.CCMS = global.CCMS || {});
  const U = CCMS.Utils;

  function clone(value) {
    if (value == null) return value;
    return JSON.parse(JSON.stringify(value));
  }

  function memoryStorage() {
    const map = new Map();
    return {
      getItem: function (key) { return map.has(key) ? map.get(key) : null; },
      setItem: function (key, value) { map.set(key, String(value)); },
      removeItem: function (key) { map.delete(key); },
      clear: function () { map.clear(); }
    };
  }

  /* ---------------------------------------------------------
     Query object — the read surface of a table
     --------------------------------------------------------- */

  function Query(db, name) {
    this.db = db;
    this.name = name;
  }

  Object.defineProperties(Query.prototype, {
    rows: {
      get: function () { return this.db.data.tables[this.name] || []; }
    }
  });

  Query.prototype.all = function () {
    return this.rows.map(clone);
  };

  Query.prototype.where = function (predicate) {
    return this.rows.filter(predicate).map(clone);
  };

  Query.prototype.find = function (predicate) {
    const row = this.rows.find(predicate);
    return row ? clone(row) : null;
  };

  Query.prototype.byId = function (id) {
    const pk = this.db.schema.tables[this.name].pk;
    const row = this.rows.find(function (r) { return r[pk] === id; });
    return row ? clone(row) : null;
  };

  Query.prototype.count = function () {
    return this.rows.length;
  };

  /* ---------------------------------------------------------
     Database
     --------------------------------------------------------- */

  function Database(schema, options) {
    this.schema = schema;
    this.key = schema.storageKey;
    this.data = null;
    this.listeners = new Set();
    this.storage = (options && options.storage) || this._detectStorage();
    this.persistent = !this.memoryFallback;
    this.lastError = null;
    this._timer = null;
    this._txDepth = 0;
    this._backup = null;
  }

  Database.prototype._detectStorage = function () {
    try {
      const probe = '__ccms_probe__';
      global.localStorage.setItem(probe, '1');
      global.localStorage.removeItem(probe);
      return global.localStorage;
    } catch (error) {
      this.memoryFallback = true;
      return memoryStorage();
    }
  };

  Database.prototype.init = function () {
    let raw = null;
    try {
      raw = this.storage.getItem(this.key);
    } catch (error) {
      raw = null;
    }

    if (raw) {
      try {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.version === this.schema.version && parsed.tables) {
          this.data = parsed;
          const tables = Object.keys(this.schema.tables);
          for (let i = 0; i < tables.length; i += 1) {
            if (!Array.isArray(this.data.tables[tables[i]])) {
              this.data.tables[tables[i]] = [];
            }
          }
          return { seeded: false, recovered: false };
        }
      } catch (error) {
        this.lastError = 'Stored database was unreadable and has been rebuilt.';
      }
      this._blank();
      return { seeded: true, recovered: true };
    }

    this._blank();
    return { seeded: true, recovered: false };
  };

  Database.prototype._blank = function () {
    this.data = {
      version: this.schema.version,
      createdAt: U.nowStamp(),
      updatedAt: U.nowStamp(),
      tables: {}
    };
    const tables = Object.keys(this.schema.tables);
    for (let i = 0; i < tables.length; i += 1) {
      this.data.tables[tables[i]] = [];
    }
  };

  Database.prototype.table = function (name) {
    if (!this.schema.tables[name]) {
      throw new Error('Unknown table: ' + name);
    }
    return new Query(this, name);
  };

  Database.prototype._uniqueFields = function (name) {
    return this.schema.tables[name].unique || [];
  };

  Database.prototype.insert = function (name, row) {
    const def = this.schema.tables[name];
    if (!def) throw new Error('Unknown table: ' + name);

    const rows = this.data.tables[name];
    const record = Object.assign({}, row);

    if (!record[def.pk]) {
      record[def.pk] = U.uid(name === 'ticket_events' ? 'evt' : name.slice(0, 4));
    }

    if (rows.some(function (r) { return r[def.pk] === record[def.pk]; })) {
      throw new Error('Duplicate primary key in ' + name + ': ' + record[def.pk]);
    }

    const uniques = this._uniqueFields(name);
    for (let i = 0; i < uniques.length; i += 1) {
      const field = uniques[i];
      const value = record[field];
      if (value == null) continue;
      const exists = rows.some(function (r) {
        return String(r[field]).toLowerCase() === String(value).toLowerCase();
      });
      if (exists) {
        const err = new Error('Duplicate ' + field + ' in ' + name);
        err.field = field;
        err.code = 'UNIQUE';
        throw err;
      }
    }

    rows.push(record);
    this._changed();
    return clone(record);
  };

  Database.prototype.update = function (name, id, patch) {
    const def = this.schema.tables[name];
    const rows = this.data.tables[name];
    const index = rows.findIndex(function (r) { return r[def.pk] === id; });
    if (index < 0) return null;

    const next = Object.assign({}, rows[index], patch);

    const uniques = this._uniqueFields(name);
    for (let i = 0; i < uniques.length; i += 1) {
      const field = uniques[i];
      const value = next[field];
      if (value == null) continue;
      const clash = rows.some(function (r, j) {
        return j !== index && String(r[field]).toLowerCase() === String(value).toLowerCase();
      });
      if (clash) {
        const err = new Error('Duplicate ' + field + ' in ' + name);
        err.field = field;
        err.code = 'UNIQUE';
        throw err;
      }
    }

    rows[index] = next;
    this._changed();
    return clone(next);
  };

  Database.prototype.remove = function (name, id) {
    const def = this.schema.tables[name];
    const rows = this.data.tables[name];
    const index = rows.findIndex(function (r) { return r[def.pk] === id; });
    if (index < 0) return false;
    rows.splice(index, 1);
    this._changed();
    return true;
  };

  Database.prototype.nextSequence = function (name, initial) {
    const rows = this.data.tables.counters;
    let counter = rows.find(function (r) { return r.name === name; });
    if (!counter) {
      counter = { name: name, value: initial == null ? 1 : initial };
      rows.push(counter);
    }
    const value = counter.value;
    counter.value = value + 1;
    this._changed();
    return value;
  };

  Database.prototype.transaction = function (fn) {
    this._txDepth += 1;
    if (this._txDepth === 1) {
      this._backup = JSON.stringify(this.data);
    }
    try {
      const result = fn(this);
      this._txDepth -= 1;
      if (this._txDepth === 0) {
        this._backup = null;
        this._changed();
      }
      return result;
    } catch (error) {
      this._txDepth -= 1;
      if (this._txDepth === 0) {
        if (this._backup) this.data = JSON.parse(this._backup);
        this._backup = null;
      }
      throw error;
    }
  };

  Database.prototype.subscribe = function (listener) {
    this.listeners.add(listener);
    const self = this;
    return function () { self.listeners.delete(listener); };
  };

  Database.prototype._changed = function () {
    if (this._txDepth > 0) return;
    this.data.updatedAt = U.nowStamp();
    this.listeners.forEach(function (listener) {
      try { listener(); } catch (error) { /* listener errors must not break writes */ }
    });
    this._scheduleFlush();
  };

  Database.prototype._scheduleFlush = function () {
    const self = this;
    if (this._timer) clearTimeout(this._timer);
    this._timer = setTimeout(function () {
      self._timer = null;
      self.flush();
    }, 60);
  };

  Database.prototype.flush = function () {
    if (this._timer) {
      clearTimeout(this._timer);
      this._timer = null;
    }
    if (!this.data) return;
    try {
      this.storage.setItem(this.key, JSON.stringify(this.data));
      this.lastError = null;
    } catch (error) {
      this.lastError = 'Demo database could not be saved (storage quota). Data lives for this tab only.';
    }
  };

  Database.prototype.stats = function () {
    const tables = {};
    const names = Object.keys(this.schema.tables);
    for (let i = 0; i < names.length; i += 1) {
      tables[names[i]] = this.data.tables[names[i]].length;
    }
    return tables;
  };

  Database.prototype.snapshot = function () {
    return clone(this.data);
  };

  Database.prototype.reset = function () {
    try { this.storage.removeItem(this.key); } catch (error) { /* ignore */ }
    this._blank();
    this._changed();
    return true;
  };

  CCMS.Database = Database;
})(window);
