const db = require("../config/db");

exports.getDashboardStats = (req, res) => {

  const stats = {};

  db.query(
    "SELECT COUNT(*) AS users FROM users",
    (err, users) => {

      stats.users = users[0].users;

      db.query(
        "SELECT COUNT(*) AS concerts FROM concerts",
        (err, concerts) => {

          stats.concerts =
            concerts[0].concerts;

          db.query(
            "SELECT COUNT(*) AS bookings FROM bookings",
            (err, bookings) => {

              stats.bookings =
                bookings[0].bookings;

              res.json(stats);
            }
          );
        }
      );
    }
  );
};