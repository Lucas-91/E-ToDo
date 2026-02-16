const express = require("express");
const db = require("../../config/db");
const bcrypt = require("bcryptjs");
const router = express.Router();
const jwt = require("jsonwebtoken");

const options = {
  algorithm: "HS256",
  expiresIn: "24h",
  issuer: "mon-api",
  audience: "mes-user",
  header: {
    typ: "JWT",
    alg: "HS256",
  },
};

router.post("/", (req, res) => {
  try {
    db.query(`SELECT ID, email, password FROM user WHERE email=(?) `, [req.body.email] , async (err, row, fields) => {
      if (err) throw err;
      if (row.length >= 1) {
        const user = row[0];
          const isMatch = await bcrypt.compare(req.body.password, user.password);
          if (isMatch) {
            const payload = {
              user_id: user.ID,
              email: user.email,
            };
            const token = jwt.sign(payload, process.env.TOKEN_SECRET, options);
            return res.status(202).cookie("authcookie", token, { maxAge: 900000, httpOnly: true }).send({"token" : "dans ton cus"});
          }
        return res.status(409).json({ msg: "Invalid Credentials" });
      } else return res.status(409).json({ msg: "Invalid Credentials" })
    });
  } catch (error) {
    res.status(500).send(error);
  }
});
module.exports = router;