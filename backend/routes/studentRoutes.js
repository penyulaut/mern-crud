//Deklarasi
const express = require("express");
const route = express.Router();
const {
  addData,
  getData,
  getDataById,
  updateData,
  deleteData,
} = require("../controllers/studentController");

//Routing
route.get("/getData", getData);
route.post("/addData", addData);
route.get("/getData/:id", getDataById);
route.put("/editData/:id", updateData);
route.delete("/deleteData/:id", deleteData);

module.exports = route;
