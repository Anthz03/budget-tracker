// Builds and configures the Express application.
// Kept separate from `server.js` so it can be imported by tests later.

const express = require('express');
const cors = require('cors');

const authRoutes = require('./routes/auth.routes');

const app = express();

// CORS: in production, set CORS_ORIGIN to your frontend URL
// (e.g. "https://budget-tracker.vercel.app"). Comma-separate multiple origins.
// Default is "*" so local dev keeps working out of the box.
const corsOriginEnv = process.env.CORS_ORIGIN || '*';
const corsOrigin = corsOriginEnv === '*'
  ? '*'
  : corsOriginEnv.split(',').map((o) => o.trim());
app.use(cors({ origin: corsOrigin }));
app.use(express.json());

// Lightweight healthcheck so you can confirm the server is up.
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

// Mount auth routes under /api/auth.
app.use('/api/auth', authRoutes);

// 404 for anything that didn't match a route above.
app.use((req, res) => {
  res.status(404).json({ message: 'Not Found' });
});

// Central error handler. Services throw errors with a `.status` property,
// and we turn those into clean JSON responses here.
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  const status = err.status || 500;
  // Don't leak internal error details on 500s.
  const message = status === 500 ? 'Internal server error' : err.message;
  if (status === 500) {
    console.error(err);
  }
  res.status(status).json({ message });
});

module.exports = app;
