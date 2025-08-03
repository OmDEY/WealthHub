const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  googleId: {
    type: String,
    unique: true,
    sparse: true, // <-- this is key to avoid the duplicate null issue
  },
  name: String,
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: String, // Only for local users
  profilePic: String,
  createdAt: {
    type: Date,
    default: Date.now,
  }
});

module.exports = mongoose.model('User', userSchema);