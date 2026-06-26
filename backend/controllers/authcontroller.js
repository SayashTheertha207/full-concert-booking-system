const db = require("../config/db");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

exports.register = async (req, res) => {

  const { name, email, password } = req.body;

  try {

    const hashedPassword =
      await bcrypt.hash(password, 10);

    db.query(
      "INSERT INTO users(name,email,password) VALUES(?,?,?)",
      [name, email, hashedPassword],
      (err, result) => {

        if (err)
          return res.status(500).json(err);

        res.json({
          message: "User Registered"
        });
      }
    );

  } catch (err) {
    res.status(500).json(err);
  }
};

exports.login = (req, res) => {

  const { email, password } = req.body;

  db.query(
    "SELECT * FROM users WHERE email=?",
    [email],
    async (err, results) => {

      if (err)
        return res.status(500).json(err);

      if (results.length === 0)
        return res.status(400).json({
          message: "User Not Found"
        });

      const user = results[0];

      const match =
        await bcrypt.compare(
          password,
          user.password
        );

      if (!match)
        return res.status(401).json({
          message: "Invalid Password"
        });

      const token = jwt.sign(
        {
          id: user.id,
          role: user.role
        },
        process.env.JWT_SECRET,
        {
          expiresIn: "1d"
        }
      );

      res.json({
        token,
        user
      });
    }
  );
};