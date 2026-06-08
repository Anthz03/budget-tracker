// Auth controller: parses requests, delegates to the service, shapes responses.
// Keep this layer thin — no DB queries, no bcrypt/jwt calls directly.

const authService = require('../services/auth.service');

// Very small email sanity check. We deliberately avoid heavy validation libs.
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

async function register(req, res, next) {
  try {
    const { name, email, password } = req.body || {};

    // Basic input validation — fail fast with 400 before touching the DB.
    if (!name || !email || !password) {
      return res.status(400).json({ message: 'name, email, and password are required' });
    }
    if (!EMAIL_RE.test(email)) {
      return res.status(400).json({ message: 'Invalid email format' });
    }
    if (password.length < 6) {
      return res.status(400).json({ message: 'Password must be at least 6 characters' });
    }

    const result = await authService.registerUser({ name, email, password });
    return res.status(201).json(result);
  } catch (err) {
    return next(err);
  }
}

async function login(req, res, next) {
  try {
    const { email, password } = req.body || {};

    if (!email || !password) {
      return res.status(400).json({ message: 'email and password are required' });
    }

    const result = await authService.loginUser({ email, password });
    return res.status(200).json(result);
  } catch (err) {
    return next(err);
  }
}

async function me(req, res, next) {
  try {
    // `req.user` is populated by the auth middleware.
    const user = await authService.getUserById(req.user.id);
    return res.status(200).json(user);
  } catch (err) {
    return next(err);
  }
}

module.exports = {
  register,
  login,
  me,
};
