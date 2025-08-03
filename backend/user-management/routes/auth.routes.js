const router = require('express').Router();
const passport = require('passport');
const { loginSuccess, getCurrentUser, signup, login } = require('../controllers/auth.controller');
const { protect } = require('../middlewares/auth.middleware');

// Google OAuth
router.get('/google', passport.authenticate('google', { scope: ['profile', 'email'] }));

router.get(
  '/google/callback',
  passport.authenticate('google', { failureRedirect: '/' }),
  loginSuccess
);

// Get current user with token
router.get('/me', protect, getCurrentUser);

// Signup
router.post('/signup', signup);

// Login
router.post('/login', login);

module.exports = router;
