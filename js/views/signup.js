/* ============================================================
   SCR-01S — Sign Up (customer and staff variants)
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

    const isStaff = context.query.role === 'staff';
    const role = isStaff ? 'staff' : 'customer';

    CCMS.Shell.render(null, context.pathname, { auth: true });

    const fields = [
      UI.field({
        id: 'signup-name',
        name: 'name',
        label: 'Full Name',
        placeholder: 'e.g. Jane Doe',
        autocomplete: 'name',
        required: true
      }),
      UI.field({
        id: 'signup-email',
        name: 'email',
        label: isStaff ? 'Staff Email Address' : 'Email Address',
        type: 'email',
        placeholder: 'name@company.com',
        autocomplete: 'email',
        inputmode: 'email',
        spellcheck: false,
        required: true
      }),
      isStaff
        ? UI.field({
            id: 'signup-code',
            name: 'staffCode',
            label: 'Staff Authorization Code',
            type: 'password',
            placeholder: 'Enter internal code',
            autocomplete: 'off',
            spellcheck: false,
            required: true,
            hint: 'Use code <strong>' + esc(CONFIG.auth.staffCode) + '</strong> for the demo.'
          })
        : UI.field({
            id: 'signup-company',
            name: 'company',
            label: 'Company / Organization',
            placeholder: 'Optional',
            autocomplete: 'organization',
            hint: 'Optional \u2014 shown on your complaints.'
          }),
      UI.field({
        id: 'signup-password',
        name: 'password',
        label: 'Password',
        type: 'password',
        placeholder: 'Create a password',
        autocomplete: 'new-password',
        required: true,
        hint: 'At least ' + CONFIG.auth.minPasswordLength + ' characters.'
      })
    ].join('');

    CCMS.Shell.setContent(
      '<div class="auth-wrap">' +
        '<section class="auth-card" aria-labelledby="auth-title">' +
          '<div class="auth-header">' +
            '<h1 id="auth-title">Create your account</h1>' +
            '<p>Customer and staff registration use the same card</p>' +
          '</div>' +
          UI.authTabs(role) +
          '<form id="signup-form" novalidate>' +
            fields +
            '<div class="auth-submit">' +
              UI.button({
                label: isStaff ? 'Create Staff Account' : 'Create Customer Account',
                type: 'submit',
                block: true
              }) +
            '</div>' +
          '</form>' +
          '<p class="auth-alt">Already registered? ' +
            '<a data-link data-href="' + esc(CONFIG.routes.login) + '" href="' +
            esc(CCMS.Router.href(CONFIG.routes.login)) + '">Log in</a>.' +
          '</p>' +
        '</section>' +
      '</div>'
    );

    const form = document.getElementById('signup-form');

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      const submit = form.querySelector('button[type="submit"]');
      const data = CCMS.Forms.read(form);

      const payload = {
        role: role,
        name: data.name,
        email: data.email,
        password: data.password,
        company: data.company,
        staffCode: data.staffCode
      };

      CCMS.Forms.setBusy(submit, true, 'Creating account\u2026');

      CCMS.api.post('/api/auth/signup', payload).then(function (response) {
        CCMS.Forms.setBusy(submit, false);

        if (!response.ok) {
          const fields = (response.error && response.error.fields) || {};
          if (Object.keys(fields).length) {
            CCMS.Forms.applyErrors(form, fields);
          } else {
            CCMS.Shell.announce(response.error.message);
          }
          return;
        }

        CCMS.Shell.announce('Account created.');
        CCMS.Router.navigate(CONFIG.landing[response.data.user.role]);
      });
    });

    form.addEventListener('input', function (event) {
      const control = event.target;
      const container = control.closest('.field') || control.closest('.checkbox-row');
      if (!container || !container.classList.contains('has-error')) return;
      container.classList.remove('has-error');
      control.removeAttribute('aria-invalid');
      const message = container.querySelector('.field-error');
      if (message) message.remove();
    });
  }

  CCMS.Views = CCMS.Views || {};
  CCMS.Views.signup = view;
})(window);
