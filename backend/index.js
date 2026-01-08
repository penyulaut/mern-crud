const express = require("express");
const cors = require("cors");
require("dotenv").config();
const app = express();

//database
const database = require("./config/database");
database();

// middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({extended: true}));

// routes
const studentRoutes = require("./routes/studentRoutes");
// app.use("/", studentRoutes);
app.use("/mahasiswa", studentRoutes);

const PORT = process.env.PORT;
app.listen(PORT, ()=>{
    console.log(`Server running on http://localhost:${PORT}`);
});