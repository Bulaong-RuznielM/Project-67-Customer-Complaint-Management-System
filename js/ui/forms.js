/* ============================================================
   Form helpers — read values, paint inline errors, clear them
   ============================================================ */

(function (global) {
  'use strict';

  const CCMS = (global.CCMS = global.CCMS || {});
  const esc = CCMS.Utils.escapeHtml;

  function containerFor(control) {
    return control.closest('.field') || control.closest('.checkbox-row');
  }

  CCMS.Forms = {
    read: function (form) {
      const data = {};
      Array.prototype.forEach.call(form.elements, function (element) {
        if (!element.name) return;

        if (element.type === 'checkbox') {
          data[element.name] = element.checked;
        } else if (element.type === 'file') {
          data[element.name] = element.files && element.files[0] ? element.files[0] : null;
        } else {
          data[element.name] = element.value;
        }
      });
      return data;
    },

    clearErrors: function (scope) {
      scope.querySelectorAll('.has-error').forEach(function (element) {
        element.classList.remove('has-error');
      });
      scope.querySelectorAll('.field-error').forEach(function (element) {
        element.remove();
      });
      scope.querySelectorAll('[aria-invalid="true"]').forEach(function (element) {
        element.removeAttribute('aria-invalid');
        element.removeAttribute('aria-describedby');
      });
    },

    applyErrors: function (scope, errors, options) {
      const opts = options || {};
      this.clearErrors(scope);

      const keys = Object.keys(errors || {}).filter(function (key) {
        return key !== 'form';
      });

      keys.forEach(function (key) {
        const control = scope.querySelector('[name="' + key + '"]');
        if (!control) return;

        const container = containerFor(control);
        if (!container) return;

        container.classList.add('has-error');
        control.setAttribute('aria-invalid', 'true');

        const errorId = (control.id || key) + '-error';
        control.setAttribute('aria-describedby', errorId);

        const message = document.createElement('p');
        message.className = 'field-error';
        message.id = errorId;
        message.textContent = errors[key];
        container.appendChild(message);
      });

      const first = scope.querySelector('[aria-invalid="true"]');
      if (first) first.focus();

      return keys.length;
    },

    fileLabel: function (input, target) {
      input.addEventListener('change', function () {
        const file = input.files && input.files[0];
        target.textContent = file ? file.name : 'Choose file \u2014 screenshots or error logs';
        target.classList.toggle('file-name', Boolean(file));
      });
    },

    setBusy: function (button, busy, busyLabel) {
      if (!button) return;
      if (busy) {
        button.dataset.label = button.textContent;
        button.textContent = busyLabel || 'Working\u2026';
        button.disabled = true;
      } else {
        if (button.dataset.label) button.textContent = button.dataset.label;
        button.disabled = false;
      }
    }
  };
})(window);
