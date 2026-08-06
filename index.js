const express = require("express"); // Import express module to create server
const app = express(); // Initialize Express app instance
const port = 8080; // Set server port number
const path = require("path"); // Import path module for cross-platform file paths
const { v4: uuidv4 } = require("uuid");
const methodOverride = require("method-override");

app.use(express.urlencoded({ extended: true })); // Parse incoming form data into req.body
app.use(methodOverride("_method"));
app.set("view engine", "ejs"); // Set EJS as the template engine
app.set("views", path.join(__dirname, "views")); // Set directory path for EJS view templates

app.use(express.static(path.join(__dirname, "public"))); // Serve static files (CSS, JS, images) from public folder

// we dont have database so we are creating an array to store things
let posts = [
  {
    id: uuidv4(),
    username: "ahmad",
    content: "i love coading",
  },
  {
    id: uuidv4(),
    username: "ismail",
    content: "i love lllm",
  },
  {
    id: uuidv4(),
    username: "asmar",
    content: "i love AI",
  },
];

// our resourse is post so as per the restfull apis we are name the api as posts
app.get("/posts", (req, res) => {
  res.render("index.ejs", { posts });
});

//new api to add new post
app.get("/posts/new", (req, res) => {
  res.render("new.ejs");
});

// now posting it to the posts section
app.post("/posts", (req, res) => {
  // console.log(req.body);
  let { username, content } = req.body;
  let id = uuidv4();
  posts.push({ id, username, content });
  res.redirect("/posts");
  // res.send("post req working");
});

app.get("/posts/:id", (req, res) => {
  let { id } = req.params;
  let post = posts.find((p) => id === p.id);
  // console.log(post);
  // console.log(id);
  res.render("show.ejs", { post });
});

app.patch("/posts/:id", (req, res) => {
  let { id } = req.params;
  let newContent = req.body.content;
  let post = posts.find((p) => id === p.id);
  post.content = newContent;
  res.redirect("/posts");
});

app.get("/posts/:id/edit", (req, res) => {
  let { id } = req.params;
  let post = posts.find((p) => id === p.id);
  res.render("edit.ejs", { post });
});

app.delete("/posts/:id", (req, res) => {
  let { id } = req.params;
  posts = posts.filter((p) => id !== p.id);
  res.redirect("/posts");
});

app.listen(port, () => {
  console.log("listening to port : 8080"); // Log confirmation when server starts
});
