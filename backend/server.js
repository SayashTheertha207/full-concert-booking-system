const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/authRoutes");
const concertRoutes = require("./routes/concertRoutes");
const bookingRoutes = require("./routes/bookingRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/concerts", concertRoutes);
app.use("/api/bookings", bookingRoutes);

app.get("/", (req, res) => {
  res.send("API Running");
});

app.listen(5000, () => {
  console.log("Server Running On Port 5000");
});
require("dotenv").config();
const connectDB = require("./config/db");

connectDB();