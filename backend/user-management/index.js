const express = require('express');
const mongoose = require('mongoose');
const passport = require('passport');
const cookieParser = require('cookie-parser');
const cors = require('cors');
require('dotenv').config();
const session = require('express-session');

const authRoutes = require('./routes/auth.routes');
require('./config/passport');

const app = express();

app.use(
  session({
    secret: process.env.SESSION_SECRET || 'your-secret', // You should set this in your .env
    resave: false,
    saveUninitialized: false,
    cookie: {
      secure: false, // Set to true if using HTTPS
      httpOnly: true,
      maxAge: 1000 * 60 * 60 * 24, // 1 day
    },
  })
);

// Middleware
app.use(cors({ origin: process.env.FRONTEND_URL, credentials: true }));
app.use(express.json());
app.use(cookieParser());
app.use(passport.initialize());

// Add *after* session middleware
app.use(passport.initialize());
app.use(passport.session());

// Routes
app.use('/auth', authRoutes);

app.get("/", (req, res) => {
  res.send("Welcome! to WealthHub User Management Microservice");
})

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log('MongoDB connected');
    app.listen(process.env.USER_MANAGEMENT_MICROSERVICE_PORT, () =>
      console.log(`User Management Microservice running on http://localhost:${process.env.USER_MANAGEMENT_MICROSERVICE_PORT}`)
    );
  })
  .catch((err) => console.error(err));
