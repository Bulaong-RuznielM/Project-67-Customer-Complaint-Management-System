/* ============================================================
   API client — the only thing views call.
   Replace these three methods with fetch() to use a real backend.
   ============================================================ */

(function (global) {
  'use strict';

  const CCMS = (global.CCMS = global.CCMS || {});

  function withQuery(path, query) {
    if (!query) return path;
    const params = new URLSearchParams();
    Object.keys(query).forEach(function (key) {
      const value = query[key];
      if (value != null && value !== '') params.set(key, value);
    });
    const suffix = params.toString();
    return suffix ? path + '?' + suffix : path;
  }

  CCMS.api = {
    request: function (method, path, body) {
      return CCMS.Api.request(method, path, body);
    },

    get: function (path, query) {
      return CCMS.Api.request('GET', withQuery(path, query));
    },

    post: function (path, body) {
      return CCMS.Api.request('POST', path, body);
    },

    patch: function (path, body) {
      return CCMS.Api.request('PATCH', path, body);
    }
  };
})(window);
