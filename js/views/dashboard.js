/* ============================================================
   SCR-04 / SCR-04E — Support Dashboard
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
    return '/staff/tickets/' + encodeURIComponent(ticket.ticketNumber);
  }

  function statsMarkup(stats) {
    const value = function (key) {
      return stats && stats[key] != null ? String(stats[key]) : '\u2014';
    };
    return '<div class="stats" id="dashboard-stats">' +
      UI.statCard('Open', value('open')) +
      UI.statCard('In Progress', value('inProgress')) +
      UI.statCard('Resolved', value('resolved')) +
      UI.statCard('Critical Priority', value('critical')) +
      '</div>';
  }

  function updateStats(stats) {
    const container = document.getElementById('dashboard-stats');
    if (!container) return;
    const values = [
      String(stats.open),
      String(stats.inProgress),
      String(stats.resolved),
      String(stats.critical)
    ];
    container.querySelectorAll('.stat-value').forEach(function (node, index) {
      node.textContent = values[index];
    });
  }

  function row(ticket) {
    return '<tr>' +
      UI.td('Ticket ID', '<span class="ticket-id">' + esc(ticket.ticketNumber) + '</span>') +
      UI.td('Category', esc(UI.categoryText(ticket.category)), 'cat-cell') +
      UI.td('Subject', esc(ticket.subject), 'subject-cell') +
      UI.td('Customer', esc(ticket.customer.name)) +
      UI.td('Priority', UI.badge(ticket.priority)) +
      UI.td('Status', UI.badge(ticket.status)) +
      UI.td('Received', esc(U.fmtDate(ticket.receivedAt))) +
      UI.td('', '<a class="link-btn" data-link data-href="' + esc(detailPath(ticket)) +
        '" href="' + esc(CCMS.Router.href(detailPath(ticket))) + '">View</a>') +
      '</tr>';
  }

  function tableMarkup(rowsHtml, loading) {
    return '<div class="table-wrap">' +
      '<table class="data-table">' +
        '<thead><tr>' +
          '<th scope="col">Ticket ID</th>' +
          '<th scope="col">Category</th>' +
          '<th scope="col">Subject</th>' +
          '<th scope="col">Customer</th>' +
          '<th scope="col">Priority</th>' +
          '<th scope="col">Status</th>' +
          '<th scope="col">Received</th>' +
          '<th scope="col"><span class="sr-only">Actions</span></th>' +
        '</tr></thead>' +
        '<tbody id="dashboard-body">' + (loading ? UI.skeletonRows(8, 4) : rowsHtml) + '</tbody>' +
      '</table>' +
    '</div>';
  }

  function emptyMarkup(hasFilters) {
    return '<div class="card">' + UI.emptyState({
      icon: 'search',
      title: M.staffEmptyTitle,
      copy: M.staffEmptyCopy,
      action: hasFilters
        ? UI.button({ label: 'Clear Filters', variant: 'secondary', action: 'clear-filters' })
        : ''
    }) + '</div>';
  }

  function view(context) {
    const user = CCMS.Session.currentUser(CCMS.db);
    if (!user) {
      CCMS.Router.replace(CONFIG.routes.login);
      return;
    }
    if (user.role !== 'staff') {
      CCMS.Router.replace(CONFIG.landing.customer);
      return;
    }

    const previewNoResults = context.query.state === 'no-results';
    const filters = { search: '', status: '', category: '' };

    if (previewNoResults) {
      filters.search = 'billing';
      filters.status = 'Resolved';
    }

    CCMS.Shell.render(user, context.pathname);

    const statusOptions = CONFIG.data.activeStatuses;
    const categoryOptions = CONFIG.data.categoryOrder.map(function (code) {
      return { value: code, label: code + ' \u2014 ' + CONFIG.data.categories[code] };
    });

    CCMS.Shell.setContent(
      UI.pageHead({
        eyebrow: 'Agent console',
        title: 'Support Dashboard',
        description:
          'Central queue of all customer complaints across every category. Open a ticket to review ' +
          'the full history and update its status.'
      }) +
      statsMarkup(null) +
      '<div class="filter-bar">' +
        '<input type="text" id="search-input" placeholder="Search by ID, subject, or customer"' +
          ' aria-label="Search complaints" autocomplete="off" value="' + esc(filters.search) + '">' +
        '<select id="status-filter" aria-label="Filter by status">' +
          '<option value="">All Statuses</option>' +
          statusOptions.map(function (status) {
            return '<option value="' + esc(status) + '"' +
              (filters.status === status ? ' selected' : '') + '>' + esc(status) + '</option>';
          }).join('') +
        '</select>' +
        '<select id="category-filter" aria-label="Filter by category">' +
          '<option value="">All Categories</option>' +
          categoryOptions.map(function (option) {
            return '<option value="' + esc(option.value) + '"' +
              (filters.category === option.value ? ' selected' : '') + '>' + esc(option.label) + '</option>';
          }).join('') +
        '</select>' +
        '<span class="filter-spacer"></span>' +
      '</div>' +
      '<div id="dashboard-alert"></div>' +
      '<div id="dashboard-region">' + tableMarkup('', true) + '</div>' +
      (previewNoResults ? UI.previewNote('no results', CONFIG.routes.dashboard) : '')
    );

    const region = document.getElementById('dashboard-region');
    const searchInput = document.getElementById('search-input');
    const statusFilter = document.getElementById('status-filter');
    const categoryFilter = document.getElementById('category-filter');

    let requestId = 0;
    let detailHandled = false;

    function hasFilters() {
      return Boolean(filters.search || filters.status || filters.category);
    }

    function openDetail(ticketNumber) {
      CCMS.TicketDetail.open(ticketNumber, {
        onClose: function () {
          CCMS.Router.navigate(CONFIG.routes.dashboard);
        },
        onUpdated: function () {
          load();
        },
        onMiss: function (message) {
          const alertBox = document.getElementById('dashboard-alert');
          if (alertBox) alertBox.innerHTML = UI.alert('error', esc(message));
          CCMS.Shell.announce(message);
        }
      });
    }

    function load() {
      requestId += 1;
      const current = requestId;

      const alertBox = document.getElementById('dashboard-alert');
      if (alertBox) alertBox.innerHTML = '';

      region.innerHTML = tableMarkup('', true);

      CCMS.api.get('/api/tickets', filters).then(function (response) {
        if (current !== requestId) return;

        if (!response.ok) {
          region.innerHTML = UI.alert('error', esc(response.error.message));
          return;
        }

        updateStats(response.data.stats);

        const tickets = response.data.tickets;

        if (!tickets.length) {
          region.innerHTML = emptyMarkup(hasFilters());
          const clear = region.querySelector('[data-action="clear-filters"]');
          if (clear) {
            clear.addEventListener('click', function () {
              filters.search = '';
              filters.status = '';
              filters.category = '';
              searchInput.value = '';
              statusFilter.value = '';
              categoryFilter.value = '';
              load();
            });
          }
        } else {
          region.innerHTML = tableMarkup(tickets.map(row).join(''), false);
        }

        if (!detailHandled && context.params && context.params.id) {
          detailHandled = true;
          openDetail(context.params.id);
        }
      });
    }

    const debounced = U.debounce(function () {
      filters.search = searchInput.value.trim();
      load();
    }, 220);

    searchInput.addEventListener('input', debounced);
    statusFilter.addEventListener('change', function () {
      filters.status = statusFilter.value;
      load();
    });
    categoryFilter.addEventListener('change', function () {
      filters.category = categoryFilter.value;
      load();
    });

    load();
  }

  CCMS.Views = CCMS.Views || {};
  CCMS.Views.dashboard = view;
})(window);
