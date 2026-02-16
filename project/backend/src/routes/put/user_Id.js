const express = require("express");
const db = require("../../config/db");
const router = express.Router();

router.put("/:id", (req, res) => {
  try {
    db.query(
      `UPDATE user SET 
        email=${req.body.email},
        password=${req.body.password},
        firstname=${req.body.firstname},
        name=${req.body.name},
        WHERE user.id = ${req.user.id}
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
