// Auth service: all auth-related business logic lives here.
// Controllers stay thin and just translate HTTP <-> these functions.

const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const prisma = require('../config/db');

// Cost factor for bcrypt. 10 is a sensible default for development.
const SALT_ROUNDS = 10;

// How long a JWT stays valid. Kept short-ish since we have no refresh tokens.
const JWT_EXPIRES_IN = '7d';

/**
 * Register a new user.
 * Throws an Error with a `.status` property so the controller can map it to HTTP.
 */
async function registerUser({ name, email, password }) {
  // Reject duplicates up front for a cleaner error than a DB constraint failure.
  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    const err = new Error('Email is already registered');
    err.status = 409;
    throw err;
  }

  const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);

  await prisma.user.create({
    data: { name, email, password: hashedPassword },
  });

  return { message: 'User registered successfully' };
}

/**
 * Verify credentials and return a signed JWT plus public user info.
 */
async function loginUser({ email, password }) {
  const user = await prisma.user.findUnique({ where: { email } });
  // Same error for "no user" and "wrong password" so we don't leak which emails exist.
  if (!user) {
    const err = new Error('Invalid email or password');
    err.status = 401;
    throw err;
  }

  const passwordMatches = await bcrypt.compare(password, user.password);
  if (!passwordMatches) {
    const err = new Error('Invalid email or password');
    err.status = 401;
    throw err;
  }

  const token = jwt.sign(
    { sub: user.id, email: user.email },
    process.env.JWT_SECRET,
    { expiresIn: JWT_EXPIRES_IN }
  );

  return {
    token,
    user: { id: user.id, name: user.name, email: user.email },
  };
}

/**
 * Fetch the public profile for an already-authenticated user.
 */
async function getUserById(id) {
  const user = await prisma.user.findUnique({
    where: { id },
    select: { id: true, name: true, email: true },
  });

  if (!user) {
    const err = new Error('User not found');
    err.status = 404;
    throw err;
  }

  return user;
}

module.exports = {
  registerUser,
  loginUser,
  getUserById,
};
