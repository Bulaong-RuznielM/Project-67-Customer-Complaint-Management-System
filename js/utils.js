/* ============================================================
   Shared helpers
   ============================================================ */

(function (global) {
  'use strict';

  const CCMS = (global.CCMS = global.CCMS || {});

  let uidCounter = 0;

  function pad(value, length) {
    return String(value).padStart(length, '0');
  }

  function escapeHtml(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (ch) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
    });
  }

  function nowStamp() {
    const d = new Date();
    return (
      d.getFullYear() +
      '-' + pad(d.getMonth() + 1, 2) +
      '-' + pad(d.getDate(), 2) +
      'T' + pad(d.getHours(), 2) +
      ':' + pad(d.getMinutes(), 2)
    );
  }

  function fmtDateTime(value) {
    if (!value) return '\u2014';
    return String(value).replace('T', ' ').slice(0, 16);
  }

  function fmtDate(value) {
    if (!value) return '\u2014';
    return String(value).slice(0, 10);
  }

  function initials(name) {
    return String(name || '')
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map(function (part) { return part.charAt(0); })
      .join('')
      .toUpperCase() || '?';
  }

  function debounce(fn, wait) {
    let timer = null;
    return function debounced() {
      const args = arguments;
      const self = this;
      if (timer) clearTimeout(timer);
      timer = setTimeout(function () {
        timer = null;
        fn.apply(self, args);
      }, wait);
    };
  }

  function sleep(ms) {
    return new Promise(function (resolve) { setTimeout(resolve, ms); });
  }

  function uid(prefix) {
    uidCounter += 1;
    return (
      (prefix || 'id') + '_' +
      Date.now().toString(36) + uidCounter.toString(36) +
      Math.random().toString(36).slice(2, 6)
    );
  }

  function formatBytes(bytes) {
    const n = Number(bytes) || 0;
    if (n < 1024) return n + ' B';
    if (n < 1024 * 1024) return (n / 1024).toFixed(1) + ' KB';
    return (n / (1024 * 1024)).toFixed(1) + ' MB';
  }

  function roleLabel(role) {
    return role === 'staff' ? 'Support Agent' : 'Customer';
  }

  CCMS.Utils = {
    pad: pad,
    escapeHtml: escapeHtml,
    nowStamp: nowStamp,
    fmtDateTime: fmtDateTime,
    fmtDate: fmtDate,
    initials: initials,
    debounce: debounce,
    sleep: sleep,
    uid: uid,
    formatBytes: formatBytes,
    roleLabel: roleLabel
  };
})(window);
