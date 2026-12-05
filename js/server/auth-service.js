/* ============================================================
   Auth service
   Demo accounts accept any non-empty password (by design).
   Real sign-ups store a salted SHA-256 hash.
   ============================================================ */

(function (global) {
  'use strict';

  const CCMS = (global.CCMS = global.CCMS || {});
  const U = CCMS.Utils;
  const M = CCMS.CONFIG.messages;

  function apiError(status, message, fields) {
    const error = new Error(message);
    error.status = status;
    error.fields = fields || null;
    return error;
  }

  function hex(buffer) {
    return Array.prototype.map.call(new Uint8Array(buffer), function (byte) {
      return byte.toString(16).padStart(2, '0');
    }).join('');
  }

  function fallbackHash(value) {
    let hash = 2166136261;
    for (let i = 0; i < value.length; i += 1) {
      hash ^= value.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }
    return (hash >>> 0).toString(16);
  }

  function hashPassword(password, salt) {
    const payload = salt + ':' + password;
    if (global.crypto && global.crypto.subtle && global.isSecureContext) {
      return global.crypto.subtle
        .digest('SHA-256', new TextEncoder().encode(payload))
        .then(function (digest) { return 'sha256$' + salt + '$' + hex(digest); });
    }
    return Promise.resolve('fallback$' + salt + '$' + fallbackHash(payload));
  }

  function verifyPassword(password, stored) {
    if (!stored) return Promise.resolve(false);
    const parts = String(stored).split('$');
    if (parts.length !== 3) return Promise.resolve(false);
    return hashPassword(password, parts[1]).then(function (candidate) {
      return candidate === stored;
    });
  }

  function publicUser(user) {
    return {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      company: user.company || null,
      initials: U.initials(user.name)
    };
  }

  function findByEmail(db, email) {
    const needle = String(email == null ? '' : email).trim().toLowerCase();
    return db.table('users').find(function (user) {
      return String(user.email).toLowerCase() === needle;
    });
  }

  CCMS.AuthService = {
    login: function (db, input) {
      const errors = CCMS.Validate.login(input);
      if (Object.keys(errors).length) {
        throw apiError(400, M.loginInvalid, errors);
      }

      const user = findByEmail(db, input.email);
      if (!user) throw apiError(401, M.loginInvalid, { form: M.loginInvalid });

      const password = String(input.password || '');
      const check = user.isDemo
        ? Promise.resolve(password.length > 0)
        : verifyPassword(password, user.passwordHash);

      return check.then(function (valid) {
        if (!valid) throw apiError(401, M.loginInvalid, { form: M.loginInvalid });
        CCMS.Session.create(user);
        return { user: publicUser(user) };
      });
    },

    signup: function (db, input) {
      const role = input.role === 'staff' ? 'staff' : 'customer';
      const errors = CCMS.Validate.signup(input);

      if (role === 'staff' && String(input.staffCode || '') !== CCMS.CONFIG.auth.staffCode) {
        errors.staffCode = M.staffCodeInvalid;
      }

      if (Object.keys(errors).length) {
        throw apiError(400, M.signupInvalid, errors);
      }

      if (findByEmail(db, input.email)) {
        throw apiError(409, M.duplicateEmail, { email: M.duplicateEmail });
      }

      const salt = U.uid('slt');
      return hashPassword(String(input.password), salt).then(function (passwordHash) {
        const user = db.transaction(function (tx) {
          return tx.insert('users', {
            name: String(input.name).trim(),
            email: String(input.email).trim(),
            passwordHash: passwordHash,
            role: role,
            company: role === 'staff'
              ? 'ApexCloud'
              : (String(input.company || '').trim() || null),
            isDemo: false,
            createdAt: U.nowStamp()
          });
        });

        CCMS.Session.create(user);
        return { user: publicUser(user) };
      });
    },

    logout: function () {
      CCMS.Session.clear();
      return { ok: true };
    }
  };
})(window);
