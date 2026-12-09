/* ============================================================
   Ticket service — scoping, stats, creation, status transitions
   ============================================================ */

(function (global) {
  'use strict';

  const CCMS = (global.CCMS = global.CCMS || {});
  const U = CCMS.Utils;
  const CONFIG = CCMS.CONFIG;
  const M = CONFIG.messages;

  function apiError(status, message, fields) {
    const error = new Error(message);
    error.status = status;
    error.fields = fields || null;
    return error;
  }

  function customerOf(db, customerId) {
    const user = db.table('users').byId(customerId);
    if (!user) {
      return { id: customerId, name: 'Unknown customer', email: '', company: null };
    }
    return {
      id: user.id,
      name: user.name,
      email: user.email,
      company: user.company || null
    };
  }

  function serialize(db, ticket) {
    return Object.assign({}, ticket, {
      categoryLabel: CONFIG.data.categories[ticket.category] || ticket.category,
      customer: customerOf(db, ticket.customerId)
    });
  }

  function findTicket(db, reference) {
    const key = String(reference == null ? '' : reference).trim();
    if (!key) return null;
    const byNumber = db.table('tickets').find(function (ticket) {
      return String(ticket.ticketNumber).toLowerCase() === key.toLowerCase();
    });
    return byNumber || db.table('tickets').byId(key);
  }

  function visibleOrThrow(ticket, user) {
    if (!ticket) throw apiError(404, M.lookupMiss);
    if (user.role === 'customer' && ticket.customerId !== user.id) {
      throw apiError(404, M.lookupMiss);
    }
    return ticket;
  }

  function computeStats(db) {
    const active = db.table('tickets').where(function (ticket) {
      return ticket.status !== 'Closed';
    });
    return {
      open: active.filter(function (t) { return t.status === 'Open'; }).length,
      inProgress: active.filter(function (t) { return t.status === 'In Progress'; }).length,
      resolved: active.filter(function (t) { return t.status === 'Resolved'; }).length,
      critical: active.filter(function (t) { return t.priority === 'Critical'; }).length,
      total: active.length
    };
  }

  function compareNewestFirst(a, b) {
    if (a.receivedAt !== b.receivedAt) return a.receivedAt < b.receivedAt ? 1 : -1;
    return a.ticketNumber < b.ticketNumber ? 1 : -1;
  }

  CCMS.TicketService = {
    stats: function (db) {
      return computeStats(db);
    },

    list: function (db, user, query) {
      const filters = query || {};
      let tickets = db.table('tickets').all();

      if (user.role === 'customer') {
        tickets = tickets.filter(function (ticket) { return ticket.customerId === user.id; });
      } else {
        tickets = tickets.filter(function (ticket) { return ticket.status !== 'Closed'; });

        const search = String(filters.search || '').trim().toLowerCase();
        if (search) {
          tickets = tickets.filter(function (ticket) {
            const customer = customerOf(db, ticket.customerId);
            return (
              String(ticket.ticketNumber).toLowerCase().indexOf(search) >= 0 ||
              String(ticket.subject).toLowerCase().indexOf(search) >= 0 ||
              String(customer.name).toLowerCase().indexOf(search) >= 0
            );
          });
        }

        if (filters.status) {
          tickets = tickets.filter(function (ticket) { return ticket.status === filters.status; });
        }

        if (filters.category) {
          tickets = tickets.filter(function (ticket) { return ticket.category === filters.category; });
        }
      }

      tickets.sort(compareNewestFirst);

      return {
        tickets: tickets.map(function (ticket) { return serialize(db, ticket); }),
        stats: user.role === 'staff' ? computeStats(db) : null
      };
    },

    get: function (db, user, reference) {
      const ticket = visibleOrThrow(findTicket(db, reference), user);
      const events = db.table('ticket_events')
        .where(function (event) { return event.ticketId === ticket.id; })
        .sort(function (a, b) { return a.at < b.at ? -1 : (a.at > b.at ? 1 : 0); });
      const attachments = db.table('attachments').where(function (attachment) {
        return attachment.ticketId === ticket.id;
      });

      return {
        ticket: serialize(db, ticket),
        events: events,
        attachments: attachments
      };
    },

    create: function (db, user, payload) {
      if (user.role !== 'customer') {
        throw apiError(403, 'Only customers can submit complaints.');
      }

      const errors = CCMS.Validate.ticket(payload);
      if (Object.keys(errors).length) {
        throw apiError(400, M.submitInvalid, errors);
      }

      const now = U.nowStamp();
      const year = now.slice(0, 4);
      const created = db.transaction(function (tx) {
        const sequence = tx.nextSequence('ticket_sequence', 144);
        const ticketNumber = payload.category + '-' + year + '-' + U.pad(sequence, 4);

        const ticket = tx.insert('tickets', {
          ticketNumber: ticketNumber,
          category: payload.category,
          subject: String(payload.subject).trim(),
          description: String(payload.description).trim(),
          priority: CONFIG.data.priorities.indexOf(payload.priority) >= 0 ? payload.priority : 'Normal',
          status: 'Open',
          customerId: user.id,
          company: String(payload.company || '').trim() || null,
          receivedAt: now,
          updatedAt: now
        });

        tx.insert('ticket_events', {
          ticketId: ticket.id,
          at: now,
          actorId: user.id,
          type: 'created',
          message: 'Complaint received through the customer portal.'
        });

        if (payload.attachment && payload.attachment.name) {
          tx.insert('attachments', {
            ticketId: ticket.id,
            filename: payload.attachment.name,
            mime: payload.attachment.type || '',
            size: payload.attachment.size || 0,
            url: null
          });
        }

        return ticket;
      });

      return { ticket: serialize(db, created) };
    },

    updateStatus: function (db, user, reference, nextStatus) {
      if (user.role !== 'staff') {
        throw apiError(403, 'Only support staff can update ticket status.');
      }

      const ticket = findTicket(db, reference);
      if (!ticket) throw apiError(404, 'Ticket not found.');

      if (CONFIG.data.statuses.indexOf(nextStatus) < 0) {
        throw apiError(400, 'Unknown status: ' + nextStatus);
      }

      if (ticket.status === nextStatus) {
        return { ticket: serialize(db, ticket), changed: false };
      }

      const now = U.nowStamp();
      const updated = db.transaction(function (tx) {
        const next = tx.update('tickets', ticket.id, {
          status: nextStatus,
          updatedAt: now
        });

        tx.insert('ticket_events', {
          ticketId: ticket.id,
          at: now,
          actorId: user.id,
          type: 'status_changed',
          message: 'Status changed to ' + nextStatus + '.'
        });

        return next;
      });

      return { ticket: serialize(db, updated), changed: true };
    }
  };
})(window);
