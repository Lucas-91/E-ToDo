const express=require("express") 
const db = require("../../config/db");
const router=express.Router()

router.get("/:value", (req, res) => {
  const query = value.include("@")
  ? "SELECT * FROM user WHERE user.email = ?"
  : "SELECT * FROM user WHERE user.id = ?";
  try {
    db.query(query ,[req.params.value] , (err, rows, fields) => {
    if (err) throw err
    res.status(200).send(rows)
    })
  } catch (error) {
    res.status(500).send(error)
  }
})
module.exports=router