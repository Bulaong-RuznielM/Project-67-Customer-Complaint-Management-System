/* ============================================================
   Bootstrap — database, guards, routes
   ============================================================ */

(function (global) {
  'use strict';

  const CCMS = (global.CCMS = global.CCMS || {});
  const CONFIG = CCMS.CONFIG;
  const Router = CCMS.Router;

  const TITLES = {
    '/login': 'Log In',
    '/signup': 'Sign Up',
    '/portal/submit': 'Submit a Complaint',
    '/portal/complaints': 'My Complaints',
    '/staff/dashboard': 'Support Dashboard'
  };

  function guard(roles) {
    const user = CCMS.Session.currentUser(CCMS.db);

    if (!user) {
      Router.replace(CONFIG.routes.login);
      return null;
    }

    if (roles && roles.indexOf(user.role) < 0) {
      Router.replace(CONFIG.landing[user.role]);
      return null;
    }

    return user;
  }

  function route(handler, roles) {
    return function (context) {
      CCMS.Modal.close(true);
      const user = guard(roles);
      if (!user) return;
      handler(context, user);
    };
  }

  function boot() {
    const db = new CCMS.Database(CCMS.Schema);
    const result = db.init();

    if (result.seeded) {
      CCMS.Seed.run(db);
    }

    CCMS.db = db;
    CCMS.Api.db = db;
    db.flush();

    CCMS.Shell.mount();
    CCMS.Inspector.init();
    Router.init();

    Router.notFound = function () {
      const user = CCMS.Session.currentUser(db);
      Router.replace(user ? CONFIG.landing[user.role] : CONFIG.routes.login);
    };

    Router
      .add(CONFIG.routes.login, function (context) { CCMS.Views.login(context); })
      .add(CONFIG.routes.signup, function (context) { CCMS.Views.signup(context); })
      .add('/portal/submit', route(function (context) { CCMS.Views.submit(context); }, ['customer']))
      .add('/portal/complaints', route(function (context) { CCMS.Views.complaints(context); }, ['customer']))
      .add('/portal/complaints/:id', route(function (context) { CCMS.Views.complaints(context); }, ['customer']))
      .add('/staff/dashboard', route(function (context) { CCMS.Views.dashboard(context); }, ['staff']))
      .add('/staff/tickets/:id', route(function (context) { CCMS.Views.dashboard(context); }, ['staff']));

    document.addEventListener('ccms:route', function (event) {
      const path = event.detail.pathname;
      let label = TITLES[path];

      if (!label && path.indexOf('/portal/complaints/') === 0) label = 'Ticket Detail';
      if (!label && path.indexOf('/staff/tickets/') === 0) label = 'Ticket Detail';

      document.title = (label ? label + ' \u00b7 ' : '') + CONFIG.app.brand + ' CCMS';
    });

    global.addEventListener('beforeunload', function () {
      db.flush();
    });

    if (db.lastError && global.console) {
      global.console.warn('[CCMS]', db.lastError);
    }

    Router.resolve();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})(window);
