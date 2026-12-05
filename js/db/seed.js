/* ============================================================
   Seed data — the demo fixture
   Stats must resolve to Open 2 / In Progress 2 / Resolved 0 / Critical 2
   ============================================================ */

(function (global) {
  'use strict';

  const CCMS = (global.CCMS = global.CCMS || {});

  const SEED_TICKETS = [
    {
      id: 'tkt_acc_0143',
      ticketNumber: 'ACC-2026-0143',
      category: 'ACC',
      subject: 'Unable to log in after password reset',
      description:
        'I reset my password twice this morning but the login page still returns "Invalid credentials". ' +
        'I have a client meeting at 1:00 PM and need access to our shared document folder.',
      priority: 'High',
      status: 'Open',
      customerId: 'usr_maria',
      company: 'Northfield Law',
      receivedAt: '2026-03-18T08:42',
      updatedAt: '2026-03-18T09:10'
    },
    {
      id: 'tkt_fil_0116',
      ticketNumber: 'FIL-2026-0116',
      category: 'FIL',
      subject: 'Uploads fail on files larger than 2 GB',
      description:
        'Every upload above roughly 2 GB stops at 98% and then returns a "transfer interrupted" error. ' +
        'Smaller files upload normally. This started after last weekend\'s maintenance.',
      priority: 'High',
      status: 'In Progress',
      customerId: 'usr_daniel',
      company: 'Reyes Creative Studio',
      receivedAt: '2026-03-18T07:55',
      updatedAt: '2026-03-18T09:10'
    },
    {
      id: 'tkt_bil_0117',
      ticketNumber: 'BIL-2026-0117',
      category: 'BIL',
      subject: 'Duplicate charge on November invoice',
      description:
        'Our November invoice shows two charges for the Business 20 TB plan. We were only upgraded once. ' +
        'Requesting a refund for the duplicate transaction and confirmation that it will not recur.',
      priority: 'Critical',
      status: 'In Progress',
      customerId: 'usr_angela',
      company: 'Cruz Accounting',
      receivedAt: '2026-03-17T16:20',
      updatedAt: '2026-03-18T08:05'
    },
    {
      id: 'tkt_str_0104',
      ticketNumber: 'STR-2026-0104',
      category: 'STR',
      subject: 'Files missing after folder synchronization',
      description:
        'An entire folder of case documents is no longer visible in the web portal, although the files ' +
        'were present yesterday. They are also missing from the mobile app. This is urgent.',
      priority: 'Critical',
      status: 'Open',
      customerId: 'usr_maria',
      company: 'Northfield Law',
      receivedAt: '2026-03-14T11:08',
      updatedAt: '2026-03-14T11:08'
    },
    {
      id: 'tkt_bil_0107',
      ticketNumber: 'BIL-2026-0107',
      category: 'BIL',
      subject: 'Invoice PDF will not download',
      description:
        'The invoice PDF for February will not download. The progress bar reaches 100% and the file never ' +
        'appears in my downloads folder. I need it for our accounting records this week.',
      priority: 'Normal',
      status: 'Closed',
      customerId: 'usr_maria',
      company: 'Northfield Law',
      receivedAt: '2026-03-15T15:10',
      updatedAt: '2026-03-16T10:20'
    }
  ];

  const SEED_EVENTS = [
    { ticketId: 'tkt_acc_0143', at: '2026-03-18T08:42', actorId: 'usr_maria', type: 'created', message: 'Complaint received through the customer portal.' },
    { ticketId: 'tkt_acc_0143', at: '2026-03-18T09:10', actorId: 'usr_staff', type: 'comment', message: 'Assigned to Tier 1 Support and placed under review.' },

    { ticketId: 'tkt_fil_0116', at: '2026-03-18T07:55', actorId: 'usr_daniel', type: 'created', message: 'Complaint received through the customer portal.' },
    { ticketId: 'tkt_fil_0116', at: '2026-03-18T08:30', actorId: 'usr_staff', type: 'comment', message: 'Assigned to Tier 1 Support and placed under review.' },
    { ticketId: 'tkt_fil_0116', at: '2026-03-18T09:10', actorId: 'usr_staff', type: 'status_changed', message: 'Status changed to In Progress.' },

    { ticketId: 'tkt_bil_0117', at: '2026-03-17T16:20', actorId: 'usr_angela', type: 'created', message: 'Complaint received through the customer portal.' },
    { ticketId: 'tkt_bil_0117', at: '2026-03-18T08:05', actorId: 'usr_staff', type: 'status_changed', message: 'Status changed to In Progress.' },

    { ticketId: 'tkt_str_0104', at: '2026-03-14T11:08', actorId: 'usr_maria', type: 'created', message: 'Complaint received through the customer portal.' },
    { ticketId: 'tkt_str_0104', at: '2026-03-14T13:25', actorId: 'usr_staff', type: 'comment', message: 'Escalated for data-integrity review.' },

    { ticketId: 'tkt_bil_0107', at: '2026-03-15T15:10', actorId: 'usr_maria', type: 'created', message: 'Complaint received through the customer portal.' },
    { ticketId: 'tkt_bil_0107', at: '2026-03-15T16:05', actorId: 'usr_staff', type: 'status_changed', message: 'Status changed to In Progress.' },
    { ticketId: 'tkt_bil_0107', at: '2026-03-16T09:15', actorId: 'usr_staff', type: 'status_changed', message: 'Status changed to Resolved.' },
    { ticketId: 'tkt_bil_0107', at: '2026-03-16T10:20', actorId: 'usr_staff', type: 'status_changed', message: 'Status changed to Closed.' }
  ];

  CCMS.Seed = {
    run: function (db) {
      db.transaction(function (tx) {
        tx.insert('users', {
          id: 'usr_maria',
          name: 'Maria Santos',
          email: 'maria.santos@northfieldlaw.com',
          passwordHash: null,
          role: 'customer',
          company: 'Northfield Law',
          isDemo: true,
          createdAt: '2026-02-02T09:00'
        });

        tx.insert('users', {
          id: 'usr_staff',
          name: 'J. Dela Cruz',
          email: 'agent@apexcloud.com',
          passwordHash: null,
          role: 'staff',
          company: 'ApexCloud',
          isDemo: true,
          createdAt: '2026-01-12T08:00'
        });

        tx.insert('users', {
          id: 'usr_daniel',
          name: 'Daniel Reyes',
          email: 'daniel.reyes@example.com',
          passwordHash: null,
          role: 'customer',
          company: 'Reyes Creative Studio',
          isDemo: false,
          createdAt: '2026-02-14T10:20'
        });

        tx.insert('users', {
          id: 'usr_angela',
          name: 'Angela Cruz',
          email: 'angela.cruz@example.com',
          passwordHash: null,
          role: 'customer',
          company: 'Cruz Accounting',
          isDemo: false,
          createdAt: '2026-02-20T14:05'
        });

        SEED_TICKETS.forEach(function (ticket) {
          tx.insert('tickets', ticket);
        });

        SEED_EVENTS.forEach(function (event) {
          tx.insert('ticket_events', {
            ticketId: event.ticketId,
            at: event.at,
            actorId: event.actorId,
            type: event.type,
            message: event.message
          });
        });

        tx.data.tables.counters.push({ name: 'ticket_sequence', value: 144 });
      });

      return db;
    }
  };
})(window);
