const express = require("express");
const path = require("path");
const app = express() ; 

port = 8080 ;

app.use(express.urlencoded({extended: true}));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.set(express.static(path.join(__dirname, "public")))

app.get("/", (req, res)=>{
  res.send("server working well!");
})

app.listen(port, ()=>{
  console.log(`receiving @ port ${port}`)
})