const express = require("express")
const router = express.Router()
const Student = require("../models/student")

// CREATE
router.post("/", async (req,res)=>{
    const student = new Student(req.body)
    const data = await student.save()
    res.send(data)
})

// READ
router.get("/", async (req,res)=>{
    const data = await Student.find()
    res.send(data)
})

// UPDATE
router.put("/:id", async (req,res)=>{
    const data = await Student.findByIdAndUpdate(req.params.id, req.body,{new:true})
    res.send(data)
})

// DELETE
router.delete("/:id", async (req,res)=>{
    const data = await Student.findByIdAndDelete(req.params.id)
    res.send(data)
})

module.exports = router