/* ============================================================
   SCR-05 / SCR-05S — Ticket detail (modal, sheet under 640px)
   ============================================================ */

(function (global) {
  'use strict';

  const CCMS = (global.CCMS = global.CCMS || {});
  const UI = CCMS.UI;
  const CONFIG = CCMS.CONFIG;
  const esc = CCMS.Utils.escapeHtml;
  const U = CCMS.Utils;

  function metaItem(label, value) {
    return '<div>' +
      '<div class="meta-label">' + esc(label) + '</div>' +
      '<div class="meta-value">' + value + '</div>' +
      '</div>';
  }

  function bodyMarkup(data, isStaff) {
    const ticket = data.ticket;
    const events = data.events || [];
    const attachments = data.attachments || [];

    const meta = [
      metaItem('Category', esc(UI.categoryText(ticket.category))),
      metaItem('Status', UI.badge(ticket.status))
    ];

    if (isStaff) {
      meta.push(metaItem('Customer', esc(ticket.customer.name)));
    }

    meta.push(metaItem('Priority', UI.badge(ticket.priority)));
    meta.push(metaItem('Email', esc(ticket.customer.email || '\u2014')));
    meta.push(metaItem('Company', esc(ticket.company || ticket.customer.company || '\u2014')));
    meta.push(metaItem('Received', esc(U.fmtDateTime(ticket.receivedAt))));
    meta.push(metaItem('Last Updated', esc(U.fmtDateTime(ticket.updatedAt))));

    const timeline = events.length
      ? '<ul class="timeline">' + events.map(function (event) {
          return '<li>' +
            '<div class="tl-time">' + esc(U.fmtDateTime(event.at)) + '</div>' +
            '<div class="tl-text">' + esc(event.message) + '</div>' +
            '</li>';
        }).join('') + '</ul>'
      : '<p class="hint">No activity recorded yet.</p>';

    const attachmentList = attachments.length
      ? '<h3 class="section-title">Attachments</h3>' +
        '<ul class="attachments">' + attachments.map(function (attachment) {
          return '<li><span>' + esc(attachment.filename) + '</span>' +
            '<span class="size">' + esc(U.formatBytes(attachment.size)) + '</span></li>';
        }).join('') + '</ul>'
      : '';

    const agentBar = isStaff
      ? '<div class="agent-bar">' +
          '<label for="detail-status">Update status</label>' +
          '<select id="detail-status">' +
            CONFIG.data.statuses.map(function (status) {
              return '<option value="' + esc(status) + '"' +
                (ticket.status === status ? ' selected' : '') + '>' + esc(status) + '</option>';
            }).join('') +
          '</select>' +
          '<span class="hint">Last updated ' + esc(U.fmtDateTime(ticket.updatedAt)) + '</span>' +
        '</div>' +
        '<p class="lookup-msg" id="detail-status-error" role="alert"></p>'
      : '';

    return '<div class="meta-grid">' + meta.join('') + '</div>' +
      '<h3 class="section-title">Complaint Description</h3>' +
      '<p class="desc-box">' + esc(ticket.description) + '</p>' +
      attachmentList +
      '<h3 class="section-title">Activity</h3>' +
      timeline +
      agentBar;
  }

  function bind(data, options) {
    const ticket = data.ticket;
    const user = CCMS.Session.currentUser(CCMS.db);
    if (!user || user.role !== 'staff') return;

    const select = document.getElementById('detail-status');
    const errorBox = document.getElementById('detail-status-error');
    if (!select) return;

    select.addEventListener('change', function () {
      const nextStatus = select.value;
      const previous = ticket.status;

      select.disabled = true;
      if (errorBox) errorBox.textContent = '';

      CCMS.api.patch(
        '/api/tickets/' + encodeURIComponent(ticket.ticketNumber) + '/status',
        { status: nextStatus }
      ).then(function (response) {
        select.disabled = false;

        if (!response.ok) {
          select.value = previous;
          if (errorBox) errorBox.textContent = response.error.message;
          return;
        }

        CCMS.api.get('/api/tickets/' + encodeURIComponent(ticket.ticketNumber)).then(function (refreshed) {
          if (!refreshed.ok) return;

          CCMS.Modal.setBody(bodyMarkup(refreshed.data, true));
          bind(refreshed.data, options);

          CCMS.Shell.announce('Status changed to ' + nextStatus + '.');
          if (options && options.onUpdated) options.onUpdated();
        });
      });
    });
  }

  CCMS.TicketDetail = {
    open: function (reference, options) {
      const opts = options || {};
      const user = CCMS.Session.currentUser(CCMS.db);
      if (!user) {
        CCMS.Router.replace(CONFIG.routes.login);
        return;
      }

      CCMS.api.get('/api/tickets/' + encodeURIComponent(reference)).then(function (response) {
        if (!response.ok) {
          if (opts.onMiss) {
            opts.onMiss(response.error.message);
          } else {
            CCMS.Shell.announce(response.error.message);
          }
          return;
        }

        const isStaff = user.role === 'staff';

        CCMS.Modal.open({
          id: response.data.ticket.ticketNumber,
          subject: response.data.ticket.subject,
          body: bodyMarkup(response.data, isStaff),
          onClose: opts.onClose
        });

        bind(response.data, opts);
      });
    },

    close: function () {
      CCMS.Modal.close();
    }
  };
})(window);
