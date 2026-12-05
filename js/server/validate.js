/* ============================================================
   Validation — shared by the browser and the simulated server.
   Edit the strings once in js/config.js → messages.
   ============================================================ */

(function (global) {
  'use strict';

  const CCMS = (global.CCMS = global.CCMS || {});
  const M = CCMS.CONFIG.messages;

  const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function isEmail(value) {
    return EMAIL_PATTERN.test(String(value == null ? '' : value).trim());
  }

  function text(value) {
    return String(value == null ? '' : value).trim();
  }

  CCMS.Validate = {
    isEmail: isEmail,

    ticket: function (input) {
      const errors = {};
      const data = CCMS.CONFIG.data;

      if (!text(input.name)) errors.name = M.nameRequired;

      if (!text(input.email) || !isEmail(input.email)) {
        errors.email = M.invalidEmail;
      }

      if (!input.category || data.categoryOrder.indexOf(input.category) < 0) {
        errors.category = M.categoryRequired;
      }

      if (!text(input.subject)) errors.subject = M.subjectRequired;

      if (text(input.description).length < 20) {
        errors.description = M.descriptionTooShort;
      }

      if (!input.consent) errors.consent = M.consentRequired;

      return errors;
    },

    signup: function (input) {
      const errors = {};
      if (!text(input.name)) errors.name = M.nameRequired;
      if (!text(input.email) || !isEmail(input.email)) errors.email = M.invalidEmail;
      if (String(input.password || '').length < CCMS.CONFIG.auth.minPasswordLength) {
        errors.password = M.passwordTooShort;
      }
      return errors;
    },

    login: function (input) {
      const errors = {};
      if (!text(input.email) || !isEmail(input.email)) errors.email = M.invalidEmail;
      if (!String(input.password || '').length) errors.password = M.loginInvalid;
      return errors;
    }
  };
})(window);
