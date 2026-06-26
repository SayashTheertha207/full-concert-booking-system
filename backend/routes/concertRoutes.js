// concert CRUD routes
const express = require("express");
const router = express.Router();
const {
  getConcerts,
  createConcert,
  updateConcert,
  deleteConcert
} = require("../controllers/concertController");

router.get("/", getConcerts);
router.post("/", createConcert);
router.put("/:id", updateConcert);
router.delete("/:id", deleteConcert);

module.exports = router;