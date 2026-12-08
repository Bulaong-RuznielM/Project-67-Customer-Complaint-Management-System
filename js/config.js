/* ============================================================
   EDIT ME FIRST
   Every brand string, demo account, category, status, route and
   user-facing message lives here. Change this file, not the views.
   ============================================================ */

(function (global) {
  'use strict';

  const CCMS = (global.CCMS = global.CCMS || {});

  CCMS.CONFIG = {
    /* ---------- Brand ---------- */
    app: {
      brand: 'ApexCloud',
      version: '1.1',
      company: 'ApexCloud Solutions Inc.',
      product: 'Customer Complaint Management System',
      tagline: 'Sign in to manage your cloud experience',
      demoNote: 'Demo build v1.1 (RBAC) \u2014 academic use only'
    },

    /* ---------- Authentication ---------- */
    auth: {
      staffCode: 'APEX2026',
      sessionTtlMs: 8 * 60 * 60 * 1000,
      minPasswordLength: 8,
      demoAccounts: {
        customer: { label: 'Customer', email: 'maria.santos@northfieldlaw.com' },
        staff: { label: 'Staff', email: 'agent@apexcloud.com' }
      }
    },

    /* ---------- Domain ---------- */
    data: {
      categories: {
        ACC: 'Account and Login Issues',
        FIL: 'File Upload and Download Issues',
        STR: 'Storage and File Management Issues',
        BAK: 'Backup and Recovery Issues',
        BIL: 'Billing and Subscription Issues'
      },
      categoryOrder: ['ACC', 'FIL', 'STR', 'BAK', 'BIL'],
      priorities: ['Low', 'Normal', 'High', 'Critical'],
      statuses: ['Open', 'In Progress', 'Resolved', 'Closed'],
      activeStatuses: ['Open', 'In Progress', 'Resolved']
    },

    /* ---------- Routes ---------- */
    routes: {
      login: '/login',
      signup: '/signup',
      submit: '/portal/submit',
      complaints: '/portal/complaints',
      complaintDetail: '/portal/complaints/:id',
      dashboard: '/staff/dashboard',
      ticketDetail: '/staff/tickets/:id'
    },

    landing: {
      guest: '/login',
      customer: '/portal/submit',
      staff: '/staff/dashboard'
    },

    /* ---------- Exact user-facing messages ---------- */
    messages: {
      nameRequired: 'Full name is required.',
      invalidEmail: 'Enter a valid email address.',
      categoryRequired: 'Select a complaint category.',
      subjectRequired: 'Subject is required.',
      descriptionTooShort: 'Describe the issue in at least 20 characters.',
      consentRequired: 'You must confirm before submitting.',
      passwordTooShort: 'Password must be at least 8 characters.',
      loginInvalid: 'Invalid email or password. Try again or use a demo account.',
      staffCodeInvalid: 'Invalid Staff Authorization Code. (Hint: APEX2026)',
      duplicateEmail: 'An account with this email already exists.',
      signupInvalid: 'Please fix the highlighted fields before continuing.',
      submitInvalid: 'Please fix the highlighted fields before submitting.',
      customerEmptyTitle: 'You have not submitted any complaints yet.',
      customerEmptyCopy: 'When you submit a complaint, it will appear here with its reference number and current status.',
      lookupEmpty: 'Please enter a ticket ID.',
      lookupMiss: 'No complaint found with that reference number tied to your account.',
      staffEmptyTitle: 'No complaints match these filters.',
      staffEmptyCopy: 'Try a different search term, status, or category.',
      sessionExpired: 'Your session has expired. Please log in again.'
    }
  };
})(window);
