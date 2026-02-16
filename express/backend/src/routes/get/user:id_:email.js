const express=require("express") 
const db = require("../../config/db");
const router=express.Router()

router.get(["/:email", "/:id"], (req, res) => {
    console.log('GET USER ID/EMAIL')
  try {
    db.query(`SELECT * FROM todo`, (err, rows, fields) => {
    if (err) throw err
    res.send(rows)
    })
  } catch (error) {
    res.send(error)
  }
})
module.exports=router