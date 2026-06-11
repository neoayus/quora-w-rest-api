const express = require("express");
const path = require("path");
const app = express() ; 

port = 8080 ;

app.use(express.urlencoded({extended: true}));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.static(path.join(__dirname, "public")))

// resource 
let posts = [
  {
    username: "ihaveyourhoe",
    content: "instagram got yo' bitch! ", 
  },
  {
    username: "neoayus",
    content: "hellow, i am neoayus", 
  },
  {
    username: "thismyalt",
    content: "this is my alt account, you can call me memphis!", 
  },
];

app.get("/", (req, res)=>{
  res.send("server working well!");
})

// Index Route : GET/posts
app.get("/posts", (req, res)=>{
  // res.send({posts});
  res.render("index.ejs", {posts});
})

// Create Route : POST/posts
// part 01: serve the form / redirect to the form
app.get("/posts/new", (req, res)=>{
  res.render("new.ejs");
})

// part 02: from inside of the form, create a new post 
app.post("/posts", (req, res)=>{
  let {username, content} = req.body;
  posts.push({username, content});
  res.redirect("/posts");
})


// Listen to the Port Number
app.listen(port, ()=>{
  console.log(`receiving @ port ${port}`)
})