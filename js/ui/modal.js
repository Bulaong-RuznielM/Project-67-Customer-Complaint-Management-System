/* ============================================================
   Modal / sheet — focus trap, Esc, backdrop, scroll lock
   ============================================================ */

(function (global) {
  'use strict';

  const CCMS = (global.CCMS = global.CCMS || {});
  const esc = CCMS.Utils.escapeHtml;

  let lastFocused = null;
  let onCloseCallback = null;
  let previousOverflow = '';

  function focusable() {
    const card = document.querySelector('.modal-card');
    if (!card) return [];
    return Array.prototype.slice.call(
      card.querySelectorAll(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )
    ).filter(function (el) { return el.offsetParent !== null; });
  }

  function onKeydown(event) {
    if (event.key === 'Escape') {
      event.preventDefault();
      CCMS.Modal.close();
      return;
    }

    if (event.key !== 'Tab') return;

    const items = focusable();
    if (!items.length) return;

    const first = items[0];
    const last = items[items.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  CCMS.Modal = {
    isOpen: function () {
      return Boolean(document.querySelector('.modal'));
    },

    open: function (options) {
      const opts = options || {};
      if (this.isOpen()) this.close(true);

      lastFocused = document.activeElement;
      onCloseCallback = opts.onClose || null;

      const root = document.getElementById('modal-root');
      root.innerHTML =
        '<div class="modal" data-modal-backdrop>' +
          '<div class="modal-card" role="dialog" aria-modal="true" aria-labelledby="modal-subject" tabindex="-1">' +
            '<div class="modal-head">' +
              '<div class="modal-head-main">' +
                '<span class="ticket-id">' + esc(opts.id) + '</span>' +
                '<div class="modal-subject" id="modal-subject">' + esc(opts.subject) + '</div>' +
              '</div>' +
              '<button class="modal-close" type="button" data-modal-close aria-label="Close ticket detail">&times;</button>' +
            '</div>' +
            '<div class="modal-body">' + (opts.body || '') + '</div>' +
          '</div>' +
        '</div>';

      previousOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';

      const backdrop = root.querySelector('[data-modal-backdrop]');
      backdrop.addEventListener('click', function (event) {
        if (event.target === backdrop) CCMS.Modal.close();
      });

      root.querySelector('[data-modal-close]').addEventListener('click', function () {
        CCMS.Modal.close();
      });

      document.addEventListener('keydown', onKeydown);

      const card = root.querySelector('.modal-card');
      if (card) card.focus();
    },

    setBody: function (html) {
      const body = document.querySelector('.modal-body');
      if (body) body.innerHTML = html;
    },

    close: function (silent) {
      const root = document.getElementById('modal-root');
      if (!root || !root.firstChild) return;

      root.innerHTML = '';
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKeydown);

      if (lastFocused && typeof lastFocused.focus === 'function') {
        lastFocused.focus();
      }
      lastFocused = null;

      const callback = onCloseCallback;
      onCloseCallback = null;
      if (!silent && callback) callback();
    }
  };
})(window);
