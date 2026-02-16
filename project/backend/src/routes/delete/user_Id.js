const express=require("express") 
const db = require("../../config/db");
const router=express.Router()

router.delete("/:id", (req, res) => {
  try {
    db.query(`DELETE FROM user WHERE user.id = ?`,[req.params.user_id], (err, rows, fields) => {
    if (err) throw err
    res.status(200).send({"msg": `Successfully deleted record number: ${req.user.id}`})
    })
  } catch (error) {
    res.status(500).send(error)
  }
})
module.exports=router