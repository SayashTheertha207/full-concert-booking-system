// booking routes
const express = require("express");
const router = express.Router();
const {
  createBooking,
  getMyBookings
} = require("../controllers/bookingController");

router.post("/", createBooking);
router.get("/my", getMyBookings);

module.exports = router;