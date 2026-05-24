// Routes for /api/auth/*.
// Wires HTTP verbs + paths to controller functions and applies middleware.

const { Router } = require('express');
const authController = require('../controllers/auth.controller');
const authMiddleware = require('../middleware/auth.middleware');

const router = Router();

router.post('/register', authController.register);
router.post('/login', authController.login);

// `authMiddleware` runs first; only then does `me` see the request.
router.get('/me', authMiddleware, authController.me);

module.exports = router;
