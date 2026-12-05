/* ============================================================
   App shell — top bar, role tabs, footer
   ============================================================ */

(function (global) {
  'use strict';

  const CCMS = (global.CCMS = global.CCMS || {});
  const esc = CCMS.Utils.escapeHtml;
  const CONFIG = CCMS.CONFIG;

  function brandMarkup() {
    return '<a class="brand" data-link data-href="/" href="' + esc(CCMS.Router.href('/')) + '">' +
        '<span class="logo-mark" aria-hidden="true">A</span>' +
        '<span class="brand-text">' +
          '<span class="brand-name">' + esc(CONFIG.app.brand) + '</span>' +
          '<span class="brand-sub">CCMS &middot; Customer Complaint Management</span>' +
        '</span>' +
      '</a>';
  }

  function topbarMarkup(user) {
    let right;

    if (user) {
      right =
        '<div class="user">' +
          '<div class="user-meta">' +
            '<strong>' + esc(user.name) + '</strong>' +
            '<span>' + esc(CCMS.Utils.roleLabel(user.role)) + '</span>' +
          '</div>' +
          '<span class="avatar" aria-hidden="true">' + esc(CCMS.Utils.initials(user.name)) + '</span>' +
        '</div>' +
        '<button class="btn-logout" type="button" data-action="logout">Log Out</button>';
    } else {
      right = '<span class="guest-chip">Guest</span>';
    }

    return brandMarkup() + '<div class="topbar-right">' + right + '</div>';
  }

  function tabsFor(user) {
    if (!user) return [];

    if (user.role === 'staff') {
      return [{ label: 'Support Dashboard', path: CONFIG.routes.dashboard, match: '/staff' }];
    }

    return [
      { label: 'Submit a Complaint', path: CONFIG.routes.submit, match: CONFIG.routes.submit },
      { label: 'My Complaints', path: CONFIG.routes.complaints, match: CONFIG.routes.complaints }
    ];
  }

  function isActive(tab, pathname) {
    if (tab.match === CONFIG.routes.submit) {
      return pathname === CONFIG.routes.submit;
    }
    return pathname.indexOf(tab.match) === 0;
  }

  CCMS.Shell = {
    mount: function () {
      this.topbar = document.getElementById('topbar');
      this.tabs = document.getElementById('tabs');
      this.footer = document.getElementById('footer');
      this.main = document.getElementById('main');

      document.addEventListener('click', function (event) {
        const trigger = event.target.closest('[data-action]');
        if (!trigger) return;

        const action = trigger.getAttribute('data-action');

        if (action === 'logout') {
          event.preventDefault();
          CCMS.api.post('/api/auth/logout').then(function () {
            CCMS.Session.clear();
            CCMS.Router.navigate(CONFIG.routes.login);
          });
        }

        if (action === 'reset-demo') {
          event.preventDefault();
          const ok = global.confirm('Reset the demo database to its seeded state? This clears every ticket you created in this browser.');
          if (!ok) return;
          CCMS.Session.clear();
          CCMS.db.reset();
          CCMS.Seed.run(CCMS.db);
          global.location.reload();
        }
      });
    },

    render: function (user, pathname, options) {
      const opts = options || {};

      this.topbar.innerHTML = topbarMarkup(user);

      const tabs = tabsFor(user);
      if (!tabs.length) {
        this.tabs.innerHTML = '';
        this.tabs.hidden = true;
      } else {
        this.tabs.hidden = false;
        this.tabs.innerHTML = tabs.map(function (tab) {
          const active = isActive(tab, pathname);
          return '<a class="tab' + (active ? ' is-active' : '') + '"' +
            (active ? ' aria-current="page"' : '') +
            ' data-link data-href="' + esc(tab.path) + '"' +
            ' href="' + esc(CCMS.Router.href(tab.path)) + '">' + esc(tab.label) + '</a>';
        }).join('');
      }

      this.footer.innerHTML =
        '<span>' + esc(CONFIG.app.company) + ' &middot; ' + esc(CONFIG.app.product) + '</span>' +
        '<span class="footer-actions">' +
          '<span>' + esc(CONFIG.app.demoNote) + '</span>' +
          '<button class="footer-reset" type="button" data-action="reset-demo">Reset demo data</button>' +
        '</span>';

      this.main.className = opts.auth ? 'main is-auth' : 'main';
    },

    setContent: function (html) {
      this.main.innerHTML = html;
      try {
        this.main.focus({ preventScroll: true });
      } catch (error) {
        this.main.focus();
      }
      global.scrollTo({ top: 0, behavior: 'auto' });
    },

    announce: function (message) {
      const region = document.getElementById('live-region');
      if (region) region.textContent = message;
    },

    focusFirstError: function () {
      const target = document.querySelector('[aria-invalid="true"]');
      if (target) {
        target.focus();
        return true;
      }
      return false;
    }
  };
})(window);
