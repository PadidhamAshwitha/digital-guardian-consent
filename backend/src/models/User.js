const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: String,

  email: {
    type: String,
    unique: true
  },

  password: String,

  role: {
    type: String,
    enum: ["ADMIN", "DOCTOR", "GUARDIAN"],
    required: true
  },

  isVerified: {
    type: Boolean,
    default: false
  },

  mfaSecret: String
});

module.exports = mongoose.model("User", userSchema);