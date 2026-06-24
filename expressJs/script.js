const express = require("express");
const app = express();

// middleware
app.use(function (req, res, next) {
  console.log("Middleware run");
  next();

})

app.get("/", function (req, res) {
  res.send("Home Page");
})

app.get("/profile", function (req, res) {
  res.send("Profile Page");
})

app.listen(3000);