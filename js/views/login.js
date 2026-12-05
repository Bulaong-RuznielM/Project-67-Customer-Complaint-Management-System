/* ============================================================
   SCR-01 / SCR-01E — Login (default and error state)
   ============================================================ */

(function (global) {
  'use strict';

  const CCMS = (global.CCMS = global.CCMS || {});
  const UI = CCMS.UI;
  const CONFIG = CCMS.CONFIG;
  const M = CONFIG.messages;
  const esc = CCMS.Utils.escapeHtml;

  function view(context) {
    const user = CCMS.Session.currentUser(CCMS.db);
    if (user) {
      CCMS.Router.replace(CONFIG.landing[user.role]);
      return;
    }

    const invalid = context.query.error === 'invalid';

    CCMS.Shell.render(null, context.pathname, { auth: true });

    const demo = CONFIG.auth.demoAccounts;

    CCMS.Shell.setContent(
      '<div class="auth-wrap">' +
        '<section class="auth-card" aria-labelledby="auth-title">' +
          '<div class="auth-header">' +
            '<h1 id="auth-title">Welcome to ' + esc(CONFIG.app.brand) + '</h1>' +
            '<p>' + esc(CONFIG.app.tagline) + '</p>' +
          '</div>' +
          UI.authTabs('login') +
          (invalid ? UI.alert('error', esc(M.loginInvalid)) : '') +
          '<form id="login-form" novalidate>' +
            UI.field({
              id: 'login-email',
              name: 'email',
              label: 'Email Address',
              type: 'email',
              placeholder: 'name@company.com',
              autocomplete: 'email',
              inputmode: 'email',
              spellcheck: false,
              required: true
            }) +
            UI.field({
              id: 'login-password',
              name: 'password',
              label: 'Password',
              type: 'password',
              placeholder: 'Enter your password',
              autocomplete: 'current-password',
              required: true
            }) +
            '<div class="auth-submit">' +
              UI.button({ label: 'Log In', type: 'submit', block: true }) +
            '</div>' +
          '</form>' +
          '<div class="demo-box">' +
            '<strong>Demo credentials</strong>' +
            '<div class="demo-line">Customer: <code>' + esc(demo.customer.email) + '</code></div>' +
            '<div class="demo-line">Staff: <code>' + esc(demo.staff.email) + '</code></div>' +
            '<div class="demo-line">Password: <em>any</em></div>' +
            '<div class="demo-actions">' +
              '<button class="demo-btn" type="button" data-demo="customer">Autofill Customer</button>' +
              '<button class="demo-btn" type="button" data-demo="staff">Autofill Staff</button>' +
            '</div>' +
          '</div>' +
          '<p class="auth-alt">No account yet? ' +
            '<a data-link data-href="' + esc(CONFIG.routes.signup) + '" href="' +
            esc(CCMS.Router.href(CONFIG.routes.signup)) + '">Create one</a>.' +
          '</p>' +
        '</section>' +
      '</div>'
    );

    const form = document.getElementById('login-form');
    const emailInput = form.elements.email;
    const passwordInput = form.elements.password;

    document.querySelectorAll('[data-demo]').forEach(function (button) {
      button.addEventListener('click', function () {
        const account = button.getAttribute('data-demo');
        emailInput.value = demo[account].email;
        passwordInput.value = 'demo';
        passwordInput.focus();
      });
    });

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      const submit = form.querySelector('button[type="submit"]');
      CCMS.Forms.setBusy(submit, true, 'Signing in\u2026');

      CCMS.api.post('/api/auth/login', {
        email: emailInput.value,
        password: passwordInput.value
      }).then(function (response) {
        CCMS.Forms.setBusy(submit, false);

        if (!response.ok) {
          if (response.error && response.error.fields && response.error.fields.email) {
            CCMS.Forms.applyErrors(form, { email: response.error.fields.email });
          }
          CCMS.Router.navigate(CONFIG.routes.login + '?error=invalid');
          return;
        }

        const role = response.data.user.role;
        CCMS.Shell.announce('Signed in as ' + response.data.user.name + '.');
        CCMS.Router.navigate(CONFIG.landing[role]);
      });
    });
  }

  CCMS.Views = CCMS.Views || {};
  CCMS.Views.login = view;
})(window);
