const express=require("express") 
const db = require("../../config/db");
const router=express.Router()

router.delete("/:id", (req, res) => {
    console.log('DELETE TODO')
  try {
    db.query(`DELETE FROM todo WHERE todo.id = ${req.params.id}`, (err, rows, fields) => {
    if (err) throw err
    res.send({"msg": `Successfully deleted record number: ${req.params.id}`})
    })
  } catch (error) {
    res.send(error)
  }
})
module.exports=router