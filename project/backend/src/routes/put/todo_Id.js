const express = require("express");
const db = require("../../config/db");
const router = express.Router();

router.put("/:id", (req, res) => {
  try {
    db.query(
      `UPDATE todo SET 
        title=${req.body.title},
        description=${req.body.description},
        due_time=${req.body.due_time},
        status=${req.body.status},
        WHERE todo.id = ${req.user.id}
         `,
      (err, rows, fields) => {
        if (err) throw err;
        res.status(200).send("mis a jour");
      }
    );
  } catch (error) {
    res.status(500).send(error);
  }
});
module.exports = router;
