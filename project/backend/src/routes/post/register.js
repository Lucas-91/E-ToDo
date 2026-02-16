require("dotenv").config();
const express = require("express");
const db = require("../../config/db");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const router = express.Router();
const salt = bcrypt.genSaltSync(10);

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

router.post("/", async (req, res) => {
  if (!req.body.email) {
    return res.status(400).json({ error: "Email manquant." });
  }
  db.query(
    `SELECT id FROM user WHERE email = ?`,
    [req.body.email],
    async (err, rows, fields) => {
      if (err) {
        return res
          .send(500)
          .json({ error: "Erreur lors de la vérification de l'utilisateur." });
      }
      if (rows.length > 0) {
        return res.status(409).json({ msg: "Account already exists." });
      } else {
        const hash = await bcrypt.hash(req.body.password, salt);
        try {
          db.query(
            `INSERT INTO  user (email, password, name, firstname) VALUES (?, ?, ?, ?)`,
            [req.body.email, hash, req.body.name, req.body.firstname],
            (err, rows, fields) => {
              if (err) throw err;
              const payload = {
                user_id: rows.insertId,
                email: req.body.email,
              };
              const token = jwt.sign(payload, process.env.TOKEN_SECRET, options);
              res.cookie("authcookie", token, {
                httpOnly: true,
                secure: true,
                sameSite: "None",
                maxAge: 24 * 60 * 60 * 1000,
              });

              res.status(201).json({ message: "ok" });
            }
          );
        } catch (error) {
          res.status(500).send("il y a eu une erreur" + error);
        }
      }
    }
  );
});
module.exports = router;
