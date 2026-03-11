const express = require("express")
const mongoose = require("mongoose")
const bodyParser = require("body-parser")

const app = express()

app.use(bodyParser.json())

// Root route
app.get("/", (req, res) => {
    res.send("Student API is running 🚀")
})

// MongoDB Atlas Connection
mongoose.connect("mongodb+srv://Ashutosh:Ashutosh123@cluster0.eq0viez.mongodb.net/studentDB")
.then(()=> console.log("MongoDB Atlas Connected"))
.catch(err => console.log(err))

// Routes
const studentRoutes = require("./routes/studentRoutes")
app.use("/students", studentRoutes)

// Render ke liye dynamic port
const PORT = process.env.PORT || 3000

app.listen(PORT, ()=>{
    console.log(`Server running on port ${PORT}`)
})