const mongoose = require("mongoose");

const consentSchema = new mongoose.Schema({
  patientName: String,
  procedure: String,
  guardian: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  doctor: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  status: {
    type: String,
    enum: ["PENDING", "APPROVED", "REJECTED"],
    default: "PENDING"
  },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Consent", consentSchema);