/* ============================================================
   Session store — stands in for a signed cookie
   ============================================================ */

(function (global) {
  'use strict';

  const CCMS = (global.CCMS = global.CCMS || {});
  const U = CCMS.Utils;
  const KEY = 'apexcloud.ccms.session.v1';
  let usingMemory = false;

  function readRaw() {
    try {
      const raw = global.localStorage.getItem(KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (error) {
      return null;
    }
  }

  CCMS.Session = {
    read: function () {
      const session = readRaw();
      if (!session || !session.token) return null;
      if (!session.expiresAt || Date.now() > session.expiresAt) {
        CCMS.Session.clear();
        return null;
      }
      return session;
    },

    write: function (session) {
      try {
        global.localStorage.setItem(KEY, JSON.stringify(session));
        usingMemory = false;
      } catch (error) {
        /* Storage may be unavailable; the in-memory session still works. */
        usingMemory = true;
        CCMS.Session._memory = session;
      }
      return session;
    },

    create: function (user) {
      const ttl = CCMS.CONFIG.auth.sessionTtlMs;
      const session = {
        token: U.uid('tok'),
        userId: user.id,
        role: user.role,
        issuedAt: Date.now(),
        expiresAt: Date.now() + ttl
      };
      return CCMS.Session.write(session);
    },

    clear: function () {
      CCMS.Session._memory = null;
      usingMemory = false;
      try { global.localStorage.removeItem(KEY); } catch (error) { /* ignore */ }
    },

    currentUser: function (db) {
      const session = usingMemory ? CCMS.Session._memory : CCMS.Session.read();
      if (!session) return null;
      const user = db.table('users').byId(session.userId);
      if (!user) {
        CCMS.Session.clear();
        return null;
      }
      return user;
    }
  };
})(window);
