const express = require("express");
const db = require("../../config/db");
const router = express.Router();

router.post("/", (req, res) => {
  try {
    db.query(
      `INSERT INTO  todo (title, description, due_time, user_id)
        VALUES ('${req.body.title}', '${req.body.description}', '${req.body.due_time}', '${req.user.user_id}');`,
      (err, rows, fields) => {
        if (err) throw err;
        res.status(200).send(rows);
      }
    );
  } catch (error) {
    res.status(500).send(error);
  }
});
module.exports = router;