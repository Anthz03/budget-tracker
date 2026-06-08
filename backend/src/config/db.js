// Single shared PrismaClient instance.
// Creating a new client per request would exhaust the SQLite connection pool,
// so we export one instance the rest of the app can import.
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

module.exports = prisma;
