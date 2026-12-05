/* ============================================================
   Router — clean paths on http(s), hash paths on file://
   ============================================================ */

(function (global) {
  'use strict';

  const CCMS = (global.CCMS = global.CCMS || {});

  const Router = {
    mode: 'history',
    routes: [],
    notFound: null,
    current: null,

    init: function () {
      this.mode = global.location.protocol === 'file:' ? 'hash' : 'history';

      global.addEventListener('popstate', function () { Router.resolve(); });
      global.addEventListener('hashchange', function () {
        if (Router.mode === 'hash') Router.resolve();
      });
      document.addEventListener('click', function (event) { Router._onClick(event); });

      return this;
    },

    add: function (pattern, handler) {
      this.routes.push({
        pattern: pattern,
        parts: pattern.split('/').filter(Boolean),
        handler: handler
      });
      return this;
    },

    href: function (path) {
      return this.mode === 'hash' ? '#' + path : path;
    },

    parse: function () {
      let full;
      if (this.mode === 'hash') {
        full = global.location.hash.replace(/^#/, '') || '/';
      } else {
        full = global.location.pathname + global.location.search;
      }

      const queryIndex = full.indexOf('?');
      const pathname = (queryIndex >= 0 ? full.slice(0, queryIndex) : full) || '/';
      const query = {};

      if (queryIndex >= 0) {
        new URLSearchParams(full.slice(queryIndex + 1)).forEach(function (value, key) {
          query[key] = value;
        });
      }

      return { pathname: pathname, query: query };
    },

    match: function (pathname) {
      const parts = pathname.split('/').filter(Boolean);

      for (let i = 0; i < this.routes.length; i += 1) {
        const route = this.routes[i];
        if (route.parts.length !== parts.length) continue;

        const params = {};
        let matched = true;

        for (let j = 0; j < route.parts.length; j += 1) {
          const part = route.parts[j];
          if (part.charAt(0) === ':') {
            params[part.slice(1)] = decodeURIComponent(parts[j]);
          } else if (part !== parts[j]) {
            matched = false;
            break;
          }
        }

        if (matched) return { route: route, params: params };
      }

      return null;
    },

    navigate: function (path, options) {
      const replace = Boolean(options && options.replace);

      if (this.mode === 'hash') {
        if (replace) {
          global.history.replaceState(null, '', '#' + path);
          this.resolve();
        } else if ('#' + path === global.location.hash) {
          this.resolve();
        } else {
          global.location.hash = path;
        }
        return;
      }

      global.history[replace ? 'replaceState' : 'pushState'](null, '', path);
      this.resolve();
    },

    replace: function (path) {
      this.navigate(path, { replace: true });
    },

    resolve: function () {
      const parsed = this.parse();
      const found = this.match(parsed.pathname);

      this.current = {
        pathname: parsed.pathname,
        query: parsed.query,
        params: found ? found.params : {},
        route: found ? found.route : null
      };

      if (!found) {
        if (this.notFound) this.notFound(this.current);
        return;
      }

      const resolved = this.current;
      found.route.handler(resolved);

      if (this.current === resolved) {
        document.dispatchEvent(new CustomEvent('ccms:route', { detail: resolved }));
      }
    },

    _onClick: function (event) {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      const link = event.target.closest('a[data-link]');
      if (!link) return;

      const target = link.getAttribute('target');
      if (target && target !== '_self') return;

      const path = link.getAttribute('data-href');
      if (!path) return;

      event.preventDefault();
      this.navigate(path);
    }
  };

  CCMS.Router = Router;
})(window);
