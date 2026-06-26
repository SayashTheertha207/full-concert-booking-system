const db = require("../config/db");

exports.getConcerts = (req, res) => {

  db.query(
    "SELECT * FROM concerts",
    (err, results) => {

      if (err)
        return res.status(500).json(err);

      res.json(results);
    }
  );
};

exports.createConcert = (req, res) => {

  const {
    title,
    venue,
    event_date,
    price,
    total_tickets
  } = req.body;

  db.query(
    `INSERT INTO concerts
    (title,venue,event_date,price,total_tickets)
    VALUES(?,?,?,?,?)`,
    [
      title,
      venue,
      event_date,
      price,
      total_tickets
    ],
    (err) => {

      if (err)
        return res.status(500).json(err);

      res.json({
        message: "Concert Created"
      });
    }
  );
};

exports.updateConcert = (req, res) => {

  const { id } = req.params;

  const {
    title,
    venue,
    event_date,
    price,
    total_tickets
  } = req.body;

  db.query(
    `UPDATE concerts
     SET title=?,
     venue=?,
     event_date=?,
     price=?,
     total_tickets=?
     WHERE id=?`,
    [
      title,
      venue,
      event_date,
      price,
      total_tickets,
      id
    ],
    (err) => {

      if (err)
        return res.status(500).json(err);

      res.json({
        message: "Concert Updated"
      });
    }
  );
};

exports.deleteConcert = (req, res) => {

  db.query(
    "DELETE FROM concerts WHERE id=?",
    [req.params.id],
    (err) => {

      if (err)
        return res.status(500).json(err);

      res.json({
        message: "Concert Deleted"
      });
    }
  );
};