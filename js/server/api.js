/* ============================================================
   Mock REST API
   Route table, auth middleware, RBAC, latency and a request log.
   Swap this one file for real fetch() calls to go full backend.
   ============================================================ */

(function (global) {
  'use strict';

  const CCMS = (global.CCMS = global.CCMS || {});
  const U = CCMS.Utils;
  const M = CCMS.CONFIG.messages;

  function ApiError(status, message, fields) {
    const error = new Error(message);
    error.status = status;
    error.fields = fields || null;
    return error;
  }

  function define(method, path, options, handler) {
    return {
      method: method,
      path: path,
      parts: path.split('/').filter(Boolean),
      public: Boolean(options.public),
      roles: options.roles || null,
      status: options.status || 200,
      handler: handler
    };
  }

  const routes = [
    define('POST', '/api/auth/login', { public: true }, function (ctx) {
      return CCMS.AuthService.login(ctx.db, ctx.body);
    }),

    define('POST', '/api/auth/signup', { public: true, status: 201 }, function (ctx) {
      return CCMS.AuthService.signup(ctx.db, ctx.body);
    }),

    define('POST', '/api/auth/logout', {}, function () {
      return CCMS.AuthService.logout();
    }),

    define('GET', '/api/auth/me', {}, function (ctx) {
      return {
        user: {
          id: ctx.user.id,
          name: ctx.user.name,
          email: ctx.user.email,
          role: ctx.user.role,
          company: ctx.user.company || null,
          initials: U.initials(ctx.user.name)
        }
      };
    }),

    define('GET', '/api/tickets', {}, function (ctx) {
      return CCMS.TicketService.list(ctx.db, ctx.user, {
        search: ctx.query.get('search') || '',
        status: ctx.query.get('status') || '',
        category: ctx.query.get('category') || ''
      });
    }),

    define('POST', '/api/tickets', { roles: ['customer'], status: 201 }, function (ctx) {
      return CCMS.TicketService.create(ctx.db, ctx.user, ctx.body);
    }),

    define('GET', '/api/tickets/:id', {}, function (ctx) {
      return CCMS.TicketService.get(ctx.db, ctx.user, ctx.params.id);
    }),

    define('GET', '/api/tickets/:id/events', {}, function (ctx) {
      return CCMS.TicketService.get(ctx.db, ctx.user, ctx.params.id);
    }),

    define('PATCH', '/api/tickets/:id/status', { roles: ['staff'] }, function (ctx) {
      return CCMS.TicketService.updateStatus(
        ctx.db,
        ctx.user,
        ctx.params.id,
        ctx.body.status
      );
    })
  ];

  function matchRoute(method, pathname) {
    for (let i = 0; i < routes.length; i += 1) {
      const route = routes[i];
      if (route.method !== method) continue;

      const pathParts = pathname.split('/').filter(Boolean);
      if (route.parts.length !== pathParts.length) continue;

      const params = {};
      let matched = true;

      for (let j = 0; j < route.parts.length; j += 1) {
        const part = route.parts[j];
        if (part.charAt(0) === ':') {
          params[part.slice(1)] = decodeURIComponent(pathParts[j]);
        } else if (part !== pathParts[j]) {
          matched = false;
          break;
        }
      }

      if (matched) return { route: route, params: params };
    }

    return null;
  }

  function nowMs() {
    return global.performance && global.performance.now
      ? global.performance.now()
      : Date.now();
  }

  const listeners = new Set();

  function errorResponse(error) {
    if (!error.status && global.console) {
      global.console.error('[CCMS API]', error);
    }
    return {
      ok: false,
      status: error.status || 500,
      error: {
        message: error.status ? error.message : 'Something went wrong. Please try again.',
        fields: error.fields || null
      }
    };
  }

  CCMS.Api = {
    db: null,
    log: [],

    subscribe: function (listener) {
      listeners.add(listener);
      return function () { listeners.delete(listener); };
    },

    request: function (method, path, body) {
      const self = this;
      const upper = String(method || 'GET').toUpperCase();
      const started = nowMs();

      return U.sleep(110 + Math.round(Math.random() * 150)).then(function () {
        try {
          const url = new URL(path, 'http://ccms.local');
          const found = matchRoute(upper, url.pathname);

          if (!found) {
            throw new ApiError(404, 'Endpoint not found: ' + upper + ' ' + url.pathname);
          }

          const route = found.route;
          const context = {
            db: self.db,
            user: null,
            body: body || {},
            query: url.searchParams,
            params: found.params
          };

          if (!route.public) {
            const user = CCMS.Session.currentUser(self.db);
            if (!user) throw new ApiError(401, M.sessionExpired);
            if (route.roles && route.roles.indexOf(user.role) < 0) {
              throw new ApiError(403, 'You do not have access to this action.');
            }
            context.user = user;
          }

          const data = route.handler(context);

          if (data && typeof data.then === 'function') {
            return data.then(
              function (resolved) {
                return self._finish(upper, path, route.status, {
                  ok: true,
                  status: route.status,
                  data: resolved
                }, started);
              },
              function (error) {
                const failure = errorResponse(error);
                return self._finish(upper, path, failure.status, failure, started);
              }
            );
          }

          return self._finish(upper, path, route.status, {
            ok: true,
            status: route.status,
            data: data
          }, started);
        } catch (error) {
          const failure = errorResponse(error);
          return self._finish(upper, path, failure.status, failure, started);
        }
      });
    },

    _finish: function (method, path, status, response, started) {
      this.log.unshift({
        at: U.nowStamp(),
        method: method,
        path: path,
        status: status,
        ms: Math.max(1, Math.round(nowMs() - started))
      });
      if (this.log.length > 40) this.log.length = 40;

      listeners.forEach(function (listener) {
        try { listener(); } catch (error) { /* ignore */ }
      });

      return response;
    }
  };
})(window);
