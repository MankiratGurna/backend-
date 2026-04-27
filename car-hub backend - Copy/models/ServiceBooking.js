const mongoose = require("mongoose");

const serviceBookingSchema = new mongoose.Schema({
  serviceType: {
    type: String,
    required: true,
  },
  date: {
    type: String,
    required: true,
  },
  location: {
    type: String,
  },
  washType: {
    type: String,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  }
});

module.exports = mongoose.model("ServiceBooking", serviceBookingSchema);
