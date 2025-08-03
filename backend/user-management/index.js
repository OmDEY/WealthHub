const express = require('express');
const mongoose = require('mongoose');
const passport = require('passport');
const cookieParser = require('cookie-parser');
const cors = require('cors');
require('dotenv').config();

const authRoutes = require('./routes/auth.routes');
require('./config/passport');

const app = express();

// Middleware
app.use(cors({ origin: process.env.FRONTEND_URL, credentials: true }));
app.use(express.json());
app.use(cookieParser());
app.use(passport.initialize());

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
