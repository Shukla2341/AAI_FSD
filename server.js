const express = require("express")
const mongoose = require("mongoose")
const bodyParser = require("body-parser")

const app = express()

app.use(bodyParser.json())

// MongoDB Atlas Connection
mongoose.connect("mongodb+srv://Ashutosh:Ashutosh123@cluster0.eq0viez.mongodb.net/?appName=Cluster0")
.then(()=> console.log("MongoDB Atlas Connected"))
.catch(err => console.log(err))

const studentRoutes = require("./routes/studentRoutes")

app.use("/students", studentRoutes)

app.listen(3000, ()=>{
    console.log("Server running on port 3000")
})