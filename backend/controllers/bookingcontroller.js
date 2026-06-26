const db = require("../config/db");

exports.createBooking = (req, res) => {

  const {
    user_id,
    concert_id,
    quantity,
    total
  } = req.body;

  db.query(
    `INSERT INTO bookings
    (user_id,concert_id,quantity,total)
    VALUES(?,?,?,?)`,
    [
      user_id,
      concert_id,
      quantity,
      total
    ],
    (err, result) => {

      if (err)
        return res.status(500).json(err);

      res.json({
        message: "Booking Created"
      });
    }
  );
};

exports.getMyBookings = (req, res) => {

  const userId = req.params.userId;

  db.query(
    "SELECT * FROM bookings WHERE user_id=?",
    [userId],
    (err, results) => {

      if (err)
        return res.status(500).json(err);

      res.json(results);
    }
  );
};