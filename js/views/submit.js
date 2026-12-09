/* ============================================================
   SCR-02 / SCR-02V — Submit a Complaint
   ============================================================ */

(function (global) {
  'use strict';

  const CCMS = (global.CCMS = global.CCMS || {});
  const UI = CCMS.UI;
  const CONFIG = CCMS.CONFIG;
  const M = CONFIG.messages;
  const esc = CCMS.Utils.escapeHtml;

  function categoryOptions() {
    return CONFIG.data.categoryOrder.map(function (code) {
      return { value: code, label: code + ' \u2014 ' + CONFIG.data.categories[code] };
    });
  }

  function profileDefaults(user) {
    return {
      name: user.name || '',
      email: user.email || '',
      company: user.company || ''
    };
  }

  function view(context) {
    const user = CCMS.Session.currentUser(CCMS.db);
    if (!user) {
      CCMS.Router.replace(CONFIG.routes.login);
      return;
    }
    if (user.role !== 'customer') {
      CCMS.Router.replace(CONFIG.landing.staff);
      return;
    }

    const previewInvalid = context.query.state === 'invalid';
    const defaults = profileDefaults(user);

    CCMS.Shell.render(user, context.pathname);

    CCMS.Shell.setContent(
      UI.pageHead({
        eyebrow: 'Customer portal',
        title: 'Submit a Complaint',
        description:
          'Tell us what went wrong and our support team will review your concern. Every complaint is ' +
          'logged, assigned a reference number, and tracked until it is resolved.'
      }) +
      '<div id="submit-alert" class="is-hidden" role="status"></div>' +
      '<form id="complaint-form" class="card" novalidate>' +
        '<div class="form-grid">' +
          UI.field({
            id: 'f-name',
            name: 'name',
            label: 'Full Name',
            value: defaults.name,
            placeholder: 'e.g. Maria Santos',
            autocomplete: 'name',
            readonly: true,
            required: true
          }) +
          UI.field({
            id: 'f-email',
            name: 'email',
            label: 'Email Address',
            type: 'email',
            value: defaults.email,
            placeholder: 'name@company.com',
            autocomplete: 'email',
            inputmode: 'email',
            spellcheck: false,
            readonly: true,
            required: true
          }) +
          UI.field({
            id: 'f-company',
            name: 'company',
            label: 'Company / Organization',
            value: defaults.company,
            placeholder: 'Optional',
            autocomplete: 'organization'
          }) +
          UI.field({
            id: 'f-category',
            name: 'category',
            label: 'Complaint Category',
            options: categoryOptions(),
            placeholderOption: 'Select a category\u2026',
            value: '',
            required: true
          }) +
          UI.field({
            id: 'f-subject',
            name: 'subject',
            label: 'Subject',
            placeholder: 'Brief summary of the issue',
            required: true,
            full: true
          }) +
          UI.field({
            id: 'f-priority',
            name: 'priority',
            label: 'Priority',
            options: CONFIG.data.priorities,
            value: 'Normal',
            hint: 'Choose Critical only for data loss or full service outages.'
          }) +
          '<div class="field">' +
            '<span class="field-label">Attachment</span>' +
            '<label class="file-field" for="f-file">' +
              '<input type="file" id="f-file" name="attachment">' +
              '<span class="file-icon">' + UI.icon('upload') + ' Upload</span>' +
              '<span data-file-name>Choose file \u2014 screenshots or error logs</span>' +
            '</label>' +
            '<span class="hint">Screenshots or error logs help us resolve faster.</span>' +
          '</div>' +
          UI.field({
            id: 'f-description',
            name: 'description',
            label: 'Description of the Issue',
            textarea: true,
            rows: 5,
            placeholder: 'Describe what happened, when it started, and what you were trying to do.',
            required: true,
            full: true
          }) +
        '</div>' +
        '<div class="checkbox-row">' +
          '<input type="checkbox" id="f-confirm" name="consent">' +
          '<label for="f-confirm">I confirm that the information provided is accurate and may be used ' +
            'by ' + esc(CONFIG.app.brand) + ' to investigate and resolve this complaint.</label>' +
        '</div>' +
        '<div class="form-actions">' +
          UI.button({ label: 'Clear Form', variant: 'secondary', action: 'clear-form' }) +
          UI.button({ label: 'Submit Complaint', type: 'submit' }) +
        '</div>' +
      '</form>'
    );

    const form = document.getElementById('complaint-form');
    const alertBox = document.getElementById('submit-alert');
    const fileInput = form.elements.attachment;
    const fileName = form.querySelector('[data-file-name]');

    if (fileName) CCMS.Forms.fileLabel(fileInput, fileName);

    function resetToProfile() {
      form.reset();
      form.elements.name.value = defaults.name;
      form.elements.email.value = defaults.email;
      form.elements.company.value = defaults.company;
      form.elements.priority.value = 'Normal';
      if (fileName) {
        fileName.textContent = 'Choose file \u2014 screenshots or error logs';
        fileName.classList.remove('file-name');
      }
      CCMS.Forms.clearErrors(form);
      alertBox.className = 'is-hidden';
      alertBox.innerHTML = '';
    }

    form.querySelector('[data-action="clear-form"]').addEventListener('click', function (event) {
      event.preventDefault();
      resetToProfile();
      form.elements.name.focus();
    });

    if (previewInvalid) {
      form.elements.email.value = String(defaults.email).split('@')[0] + '@';
      alertBox.className = 'alert alert-error';
      alertBox.innerHTML = esc(M.submitInvalid);
      CCMS.Forms.applyErrors(form, {
        email: M.invalidEmail,
        category: M.categoryRequired,
        subject: M.subjectRequired,
        description: M.descriptionTooShort,
        consent: M.consentRequired
      });
    }

    form.addEventListener('input', function (event) {
      const control = event.target;
      const container = control.closest('.field') || control.closest('.checkbox-row');
      if (!container || !container.classList.contains('has-error')) return;
      container.classList.remove('has-error');
      control.removeAttribute('aria-invalid');
      const message = container.querySelector('.field-error');
      if (message) message.remove();
    });

    form.addEventListener('submit', function (event) {
      event.preventDefault();

      const data = CCMS.Forms.read(form);
      const errors = CCMS.Validate.ticket(data);

      alertBox.className = 'is-hidden';
      alertBox.innerHTML = '';

      if (Object.keys(errors).length) {
        alertBox.className = 'alert alert-error';
        alertBox.innerHTML = esc(M.submitInvalid);
        CCMS.Forms.applyErrors(form, errors);
        return;
      }

      const submit = form.querySelector('button[type="submit"]');
      CCMS.Forms.setBusy(submit, true, 'Submitting\u2026');

      const payload = {
        name: data.name,
        email: data.email,
        company: data.company,
        category: data.category,
        subject: data.subject,
        priority: data.priority,
        description: data.description,
        consent: data.consent,
        attachment: data.attachment
          ? { name: data.attachment.name, type: data.attachment.type, size: data.attachment.size }
          : null
      };

      CCMS.api.post('/api/tickets', payload).then(function (response) {
        CCMS.Forms.setBusy(submit, false);

        if (!response.ok) {
          const fields = (response.error && response.error.fields) || null;
          alertBox.className = 'alert alert-error';
          alertBox.innerHTML = esc(response.error ? response.error.message : M.submitInvalid);
          if (fields) CCMS.Forms.applyErrors(form, fields);
          return;
        }

        const ticket = response.data.ticket;
        resetToProfile();

        alertBox.className = 'alert alert-success';
        alertBox.innerHTML =
          '<div><strong>Complaint submitted successfully.</strong> Your reference number is ' +
          '<strong>' + esc(ticket.ticketNumber) + '</strong>. You can track progress under ' +
          '<em>My Complaints</em>.</div>';

        CCMS.Shell.announce('Complaint submitted. Reference ' + ticket.ticketNumber + '.');
        global.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });
  }

  CCMS.Views = CCMS.Views || {};
  CCMS.Views.submit = view;
})(window);
