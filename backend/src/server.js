// Loads env vars first, then boots the Express app.
// Run with `npm run dev` (auto-reload) or `npm start`.

require('dotenv').config();

const app = require('./app');

const PORT = process.env.PORT || 5000;

// Fail loudly if JWT_SECRET is missing — auth would silently break otherwise.
if (!process.env.JWT_SECRET) {
  console.error('FATAL: JWT_SECRET is not set. Copy .env.example to .env and fill it in.');
  process.exit(1);
}

app.listen(PORT, () => {
  console.log(`Backend listening on http://localhost:${PORT}`);
});
