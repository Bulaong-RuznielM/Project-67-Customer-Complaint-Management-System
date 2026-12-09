/* ============================================================
   SCR-03 / SCR-03E — My Complaints
   ============================================================ */

(function (global) {
  'use strict';

  const CCMS = (global.CCMS = global.CCMS || {});
  const UI = CCMS.UI;
  const CONFIG = CCMS.CONFIG;
  const M = CONFIG.messages;
  const esc = CCMS.Utils.escapeHtml;
  const U = CCMS.Utils;

  function detailPath(ticket) {
    return '/portal/complaints/' + encodeURIComponent(ticket.ticketNumber);
  }

  function row(ticket) {
    return '<tr>' +
      UI.td('Ticket ID', '<span class="ticket-id">' + esc(ticket.ticketNumber) + '</span>') +
      UI.td('Category', esc(UI.categoryText(ticket.category)), 'cat-cell') +
      UI.td('Subject', esc(ticket.subject), 'subject-cell') +
      UI.td('Submitted', esc(U.fmtDateTime(ticket.receivedAt))) +
      UI.td('Status', UI.badge(ticket.status)) +
      UI.td('', '<a class="link-btn" data-link data-href="' + esc(detailPath(ticket)) +
        '" href="' + esc(CCMS.Router.href(detailPath(ticket))) + '">View</a>') +
      '</tr>';
  }

  function emptyMarkup() {
    return '<div class="card">' + UI.emptyState({
      icon: 'inbox',
      title: M.customerEmptyTitle,
      copy: M.customerEmptyCopy,
      action: UI.button({
        label: 'Submit a Complaint',
        attrs: 'data-link data-href="' + esc(CONFIG.routes.submit) + '"'
      })
    }) + '</div>';
  }

  function tableMarkup() {
    return '<div class="table-wrap">' +
      '<table class="data-table">' +
        '<thead><tr>' +
          '<th scope="col">Ticket ID</th>' +
          '<th scope="col">Category</th>' +
          '<th scope="col">Subject</th>' +
          '<th scope="col">Submitted</th>' +
          '<th scope="col">Status</th>' +
          '<th scope="col"><span class="sr-only">Actions</span></th>' +
        '</tr></thead>' +
        '<tbody id="complaints-body">' + UI.skeletonRows(6, 3) + '</tbody>' +
      '</table>' +
    '</div>';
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

    const previewEmpty = context.query.state === 'empty';

    CCMS.Shell.render(user, context.pathname);

    CCMS.Shell.setContent(
      UI.pageHead({
        eyebrow: 'Customer portal',
        title: 'My Complaints',
        description:
          'Track the status of complaints submitted under your account. Use the reference number to ' +
          'look up any complaint directly.'
      }) +
      '<div class="filter-bar">' +
        '<input type="text" id="lookup-input" placeholder="Enter ticket ID (e.g. ACC-2026-0143)"' +
          ' aria-label="Ticket ID to look up" autocomplete="off" spellcheck="false">' +
        UI.button({ label: 'Look Up', variant: 'secondary', action: 'lookup' }) +
        '<span class="lookup-msg" id="lookup-msg" role="status" aria-live="polite"></span>' +
      '</div>' +
      '<div id="complaints-region">' + (previewEmpty ? emptyMarkup() : tableMarkup()) + '</div>' +
      (previewEmpty ? UI.previewNote('empty', CONFIG.routes.complaints) : '')
    );

    const region = document.getElementById('complaints-region');
    const lookupInput = document.getElementById('lookup-input');
    const lookupMsg = document.getElementById('lookup-msg');
    const lookupButton = document.querySelector('[data-action="lookup"]');

    function openDetail(ticketNumber) {
      CCMS.TicketDetail.open(ticketNumber, {
        onClose: function () {
          CCMS.Router.navigate(CONFIG.routes.complaints);
        },
        onUpdated: function () {
          CCMS.Router.navigate(CONFIG.routes.complaints);
        },
        onMiss: function (message) {
          lookupMsg.textContent = message;
          lookupMsg.classList.remove('is-ok');
          CCMS.Shell.announce(message);
        }
      });
    }

    lookupButton.addEventListener('click', lookup);

    lookupInput.addEventListener('keydown', function (event) {
      if (event.key === 'Enter') {
        event.preventDefault();
        lookup();
      }
    });

    if (previewEmpty) {
      return;
    }

    CCMS.api.get('/api/tickets').then(function (response) {
      if (!response.ok) {
        region.innerHTML = UI.alert('error', esc(response.error.message));
        return;
      }

      const tickets = response.data.tickets;

      if (!tickets.length) {
        region.innerHTML = emptyMarkup();
        return;
      }

      region.innerHTML = tableMarkup();
      const body = document.getElementById('complaints-body');
      body.innerHTML = tickets.map(row).join('');

      if (context.params && context.params.id) {
        openDetail(context.params.id);
      }
    });

    function lookup() {
      const value = lookupInput.value.trim();

      if (!value) {
        lookupMsg.textContent = M.lookupEmpty;
        lookupMsg.classList.remove('is-ok');
        lookupInput.focus();
        return;
      }

      lookupMsg.textContent = '';

      CCMS.api.get('/api/tickets/' + encodeURIComponent(value)).then(function (response) {
        if (!response.ok) {
          lookupMsg.textContent = M.lookupMiss;
          lookupMsg.classList.remove('is-ok');
          CCMS.Shell.announce(M.lookupMiss);
          return;
        }

        lookupMsg.textContent = '';
        openDetail(response.data.ticket.ticketNumber);
      });
    }

  }

  CCMS.Views = CCMS.Views || {};
  CCMS.Views.complaints = view;
})(window);
