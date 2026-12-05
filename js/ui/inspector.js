/* ============================================================
   DB inspector — Ctrl + Shift + D
   Shows the tables, row counts and the API request log so the
   simulated backend can be demonstrated live.
   ============================================================ */

(function (global) {
  'use strict';

  const CCMS = (global.CCMS = global.CCMS || {});
  const esc = CCMS.Utils.escapeHtml;

  let open = false;
  let unsubscribeDb = null;
  let unsubscribeApi = null;

  function rows(data) {
    return Object.keys(data).map(function (key) {
      return '<tr><td>' + esc(key) + '</td><td>' + esc(String(data[key])) + '</td></tr>';
    }).join('');
  }

  function render() {
    const root = document.getElementById('inspector-root');
    if (!root) return;

    if (!open) {
      root.innerHTML = '';
      return;
    }

    const db = CCMS.db;
    const stats = db.stats();
    const meta = db.snapshot();
    const log = CCMS.Api.log;

    root.innerHTML =
      '<aside class="inspector" aria-label="Demo database inspector">' +
        '<div class="inspector-head">' +
          '<span>CCMS &middot; demo backend</span>' +
          '<button class="inspector-close" type="button" data-inspector-close aria-label="Close inspector">&times;</button>' +
        '</div>' +
        '<div class="inspector-body">' +
          '<h4>Database</h4>' +
          '<table>' +
            '<tr><th>storage</th><td>' + (db.persistent ? 'localStorage &middot; persistent' : 'memory &middot; this tab only') + '</td></tr>' +
            '<tr><th>schema v</th><td>' + esc(String(meta.version)) + '</td></tr>' +
            '<tr><th>updated</th><td>' + esc(meta.updatedAt || '\u2014') + '</td></tr>' +
          '</table>' +
          '<h4>Tables</h4>' +
          '<table>' + rows(stats) + '</table>' +
          '<h4>Recent API calls</h4>' +
          (log.length
            ? '<table><tr><th>method</th><th>path</th><th>code</th><th>ms</th></tr>' +
              log.slice(0, 12).map(function (entry) {
                const cls = entry.status < 400 ? 'ok' : 'err';
                return '<tr><td>' + esc(entry.method) + '</td><td>' + esc(entry.path) +
                  '</td><td class="' + cls + '">' + esc(String(entry.status)) +
                  '</td><td>' + esc(String(entry.ms)) + '</td></tr>';
              }).join('') + '</table>'
            : '<div>No calls yet.</div>') +
        '</div>' +
      '</aside>';

    root.querySelector('[data-inspector-close]').addEventListener('click', function () {
      CCMS.Inspector.toggle(false);
    });
  }

  function refresh() {
    if (open) render();
  }

  CCMS.Inspector = {
    toggle: function (next) {
      open = typeof next === 'boolean' ? next : !open;

      if (open) {
        unsubscribeDb = unsubscribeDb || CCMS.db.subscribe(refresh);
        unsubscribeApi = unsubscribeApi || CCMS.Api.subscribe(refresh);
      }

      render();
    },

    init: function () {
      document.addEventListener('keydown', function (event) {
        if (event.ctrlKey && event.shiftKey && String(event.key).toLowerCase() === 'd') {
          event.preventDefault();
          CCMS.Inspector.toggle();
        }
      });
    }
  };
})(window);
