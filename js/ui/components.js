/* ============================================================
   UI primitives — small HTML builders shared by every view
   ============================================================ */

(function (global) {
  'use strict';

  const CCMS = (global.CCMS = global.CCMS || {});
  const esc = CCMS.Utils.escapeHtml;

  function slug(value) {
    return String(value).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  }

  const ICONS = {
    inbox:
      '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M3 13h5l2 3h4l2-3h5"/><path d="M5 5h14l2 8v5a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-5z"/></svg>',
    search:
      '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true">' +
      '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg>',
    upload:
      '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M12 16V4"/><path d="M7 9l5-5 5 5"/><path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/></svg>'
  };

  function icon(name) {
    return ICONS[name] || '';
  }

  function badgeClass(value) {
    return 'badge-' + slug(value);
  }

  function badge(value) {
    return '<span class="badge ' + badgeClass(value) + '">' + esc(value) + '</span>';
  }

  function field(options) {
    const opts = options || {};
    const id = opts.id || opts.name;
    const type = opts.type || 'text';
    const error = opts.error || '';
    const describedBy = [];
    if (error) describedBy.push(id + '-error');
    if (opts.hint) describedBy.push(id + '-hint');

    const classes = ['field'];
    if (error) classes.push('has-error');
    if (opts.full) classes.push('is-full');

    const label = '<label for="' + esc(id) + '">' + opts.label +
      (opts.required ? ' <span class="req">*</span>' : '') + '</label>';

    let control;

    if (opts.textarea) {
      control = '<textarea id="' + esc(id) + '" name="' + esc(opts.name || id) + '"' +
        ' rows="' + (opts.rows || 4) + '"' +
        ' placeholder="' + esc(opts.placeholder || '') + '"' +
        (opts.required ? ' required' : '') +
        (opts.maxlength ? ' maxlength="' + opts.maxlength + '"' : '') +
        (describedBy.length ? ' aria-describedby="' + describedBy.join(' ') + '"' : '') +
        (error ? ' aria-invalid="true"' : '') +
        '>' + esc(opts.value || '') + '</textarea>';
    } else if (opts.options) {
      const selected = opts.value == null ? '' : String(opts.value);
      const items = opts.options.map(function (option) {
        const value = typeof option === 'string' ? option : option.value;
        const text = typeof option === 'string' ? option : option.label;
        return '<option value="' + esc(value) + '"' +
          (String(value) === selected ? ' selected' : '') + '>' + esc(text) + '</option>';
      }).join('');

      control = '<select id="' + esc(id) + '" name="' + esc(opts.name || id) + '"' +
        (opts.required ? ' required' : '') +
        (describedBy.length ? ' aria-describedby="' + describedBy.join(' ') + '"' : '') +
        (error ? ' aria-invalid="true"' : '') +
        '>' + (opts.placeholderOption ? '<option value="">' + esc(opts.placeholderOption) + '</option>' : '') +
        items + '</select>';
    } else {
      control = '<input id="' + esc(id) + '" name="' + esc(opts.name || id) + '"' +
        ' type="' + esc(type) + '"' +
        ' value="' + esc(opts.value || '') + '"' +
        ' placeholder="' + esc(opts.placeholder || '') + '"' +
        (opts.required ? ' required' : '') +
        (opts.autocomplete ? ' autocomplete="' + esc(opts.autocomplete) + '"' : '') +
        (opts.inputmode ? ' inputmode="' + esc(opts.inputmode) + '"' : '') +
        (opts.spellcheck === false ? ' spellcheck="false"' : '') +
        (opts.readonly ? ' readonly' : '') +
        (opts.disabled ? ' disabled' : '') +
        (describedBy.length ? ' aria-describedby="' + describedBy.join(' ') + '"' : '') +
        (error ? ' aria-invalid="true"' : '') +
        '>';
    }

    return '<div class="' + classes.join(' ') + '">' + label + control +
      (error ? '<p class="field-error" id="' + esc(id) + '-error">' + esc(error) + '</p>' : '') +
      (opts.hint ? '<p class="hint" id="' + esc(id) + '-hint">' + opts.hint + '</p>' : '') +
      '</div>';
  }

  function button(options) {
    const opts = options || {};
    const classes = ['btn', 'btn-' + (opts.variant || 'primary')];
    if (opts.block) classes.push('btn-block');
    if (opts.size === 'sm') classes.push('btn-sm');

    const attrs = [
      'type="' + (opts.type || 'button') + '"',
      'class="' + classes.join(' ') + '"'
    ];

    if (opts.id) attrs.push('id="' + esc(opts.id) + '"');
    if (opts.action) attrs.push('data-action="' + esc(opts.action) + '"');
    if (opts.disabled) attrs.push('disabled');
    if (opts.attrs) attrs.push(opts.attrs);

    return '<button ' + attrs.join(' ') + '>' + opts.label + '</button>';
  }

  function alert(kind, message, extraClass) {
    return '<div class="alert alert-' + (kind || 'info') + (extraClass ? ' ' + extraClass : '') +
      '" role="alert">' + message + '</div>';
  }

  function pageHead(options) {
    const opts = options || {};
    return '<div class="page-head">' +
      (opts.eyebrow ? '<span class="eyebrow">' + esc(opts.eyebrow) + '</span>' : '') +
      '<h1>' + esc(opts.title) + '</h1>' +
      (opts.description ? '<p class="page-desc">' + esc(opts.description) + '</p>' : '') +
      '</div>';
  }

  function previewNote(label, liveHref) {
    return '<p class="preview-note">State preview: ' + esc(label) +
      ' &middot; <a data-link href="' + esc(liveHref) + '" data-href="' + esc(liveHref) + '">Show live data</a></p>';
  }

  function statCard(label, value) {
    return '<div class="stat">' +
      '<div class="stat-label">' + esc(label) + '</div>' +
      '<div class="stat-value">' + esc(value) + '</div>' +
      '</div>';
  }

  function emptyState(options) {
    const opts = options || {};
    return '<div class="empty-state">' +
      (opts.icon ? '<div class="empty-icon">' + icon(opts.icon) + '</div>' : '') +
      '<h2>' + esc(opts.title) + '</h2>' +
      (opts.copy ? '<p>' + esc(opts.copy) + '</p>' : '') +
      (opts.action || '') +
      '</div>';
  }

  function authTabs(active) {
    const config = CCMS.CONFIG;
    const tabs = [
      { key: 'login', label: 'Login', href: config.routes.login },
      { key: 'customer', label: 'Customer Sign Up', href: config.routes.signup },
      { key: 'staff', label: 'Staff Sign Up', href: config.routes.signup + '?role=staff' }
    ];

    return '<nav class="auth-tabs" aria-label="Authentication options">' + tabs.map(function (tab) {
      const isActive = tab.key === active;
      return '<a class="auth-tab' + (isActive ? ' is-active' : '') + '"' +
        (isActive ? ' aria-current="page"' : '') +
        ' data-link data-href="' + esc(tab.href) + '"' +
        ' href="' + esc(CCMS.Router.href(tab.href)) + '">' + esc(tab.label) + '</a>';
    }).join('') + '</nav>';
  }

  function td(label, content, className) {
    return '<td data-label="' + esc(label) + '"' +
      (className ? ' class="' + className + '"' : '') + '>' + content + '</td>';
  }

  function skeletonRows(columns, rows) {
    let html = '';
    for (let r = 0; r < (rows || 4); r += 1) {
      html += '<tr class="skeleton-row">';
      for (let c = 0; c < columns; c += 1) {
        html += '<td><span class="skeleton" style="width:' + (45 + ((r + c) % 4) * 12) + '%"></span></td>';
      }
      html += '</tr>';
    }
    return html;
  }

  function options(values, selected, placeholder) {
    const items = values.map(function (value) {
      return { value: value, label: value };
    });
    return { options: items, value: selected || '', placeholderOption: placeholder || null };
  }

  CCMS.UI = {
    esc: esc,
    slug: slug,
    icon: icon,
    badge: badge,
    field: field,
    button: button,
    alert: alert,
    pageHead: pageHead,
    previewNote: previewNote,
    statCard: statCard,
    emptyState: emptyState,
    authTabs: authTabs,
    td: td,
    skeletonRows: skeletonRows,
    options: options,
    categoryLabel: function (code) {
      return CCMS.CONFIG.data.categories[code] || code;
    },
    categoryText: function (code) {
      return code + ' \u2014 ' + (CCMS.CONFIG.data.categories[code] || code);
    }
  };
})(window);
