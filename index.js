const express = require("express");
const path = require("path");
const app = express() ; 

const {v4 : uuidv4} = require("uuid");

port = 8080 ;

app.use(express.urlencoded({extended: true}));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.static(path.join(__dirname, "public")))

// method-override for PATCH Req.
const methodOverride = require("method-override");
app.use(methodOverride('_method'));

// resource 
let posts = [
  {
    id: "1a",
    username: "ihaveyourhoe",
    content: "instagram got yo' bitch! ", 
  },
  {
    id: uuidv4(),
    username: "neoayus",
    content: "hellow, i am neoayus", 
  },
  {
    id: uuidv4(),
    username: "thismyalt",
    content: "this is my alt account, you can call me memphis!", 
  },
];

app.get("/", (req, res)=>{
  res.send("server working well!");
})

// Index Route : GET/posts
app.get("/posts", (req, res)=>{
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
  posts.push({username, content, id: uuidv4()});
  res.redirect("/posts");
})

// Get Route : GET/post:id
app.get("/posts/:id", (req, res)=>{
  let {id} = req.params;
  let post = posts.find((p)=> id === p.id);
  res.render("show.ejs", {post});
})

// Edit Route : GET/post:id/edit
app.get("/posts/:id/edit", (req, res)=>{
  let { id } = req.params; 
  let post = posts.find((p)=> id === p.id);
  res.render("edit.ejs", {post});
})

// update Route : PATCH /posts/:id  (to update specific post)
app.patch("/posts/:id", (req, res)=>{
  let {id} = req.params;

  let post = posts.find((p)=> id === p.id);

  let newContent = req.body.content ;
  post.content = newContent;
  
  res.redirect("/posts");
})

// Delete Route : DELETE /posts/:id (to delete a specific post)
app.delete("/posts/:id", (req, res)=>{
  let {id} = req.params;
  posts = posts.filter((p)=> id !== p.id);
  res.redirect("/posts");
  console.log("delete route hit");
})

// Listen to the Port Number
app.listen(port, ()=>{
  console.log(`receiving @ port ${port}`)
})