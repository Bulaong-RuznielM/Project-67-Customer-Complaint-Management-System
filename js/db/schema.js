/* ============================================================
   Database schema
   Add a table here, add its fixture in seed.js, done.
   ============================================================ */

(function (global) {
  'use strict';

  const CCMS = (global.CCMS = global.CCMS || {});

  CCMS.Schema = Object.freeze({
    storageKey: 'apexcloud.ccms.db.v1',
    version: 1,
    tables: Object.freeze({
      users: {
        pk: 'id',
        unique: ['email'],
        indexes: ['role']
      },
      tickets: {
        pk: 'id',
        unique: ['ticketNumber'],
        indexes: ['customerId', 'status', 'category', 'priority']
      },
      ticket_events: {
        pk: 'id',
        indexes: ['ticketId', 'type']
      },
      attachments: {
        pk: 'id',
        indexes: ['ticketId']
      },
      sessions: {
        pk: 'token',
        indexes: ['userId']
      },
      counters: {
        pk: 'name'
      }
    })
  });
})(window);
