const express = require("express");
const bodyParser = require("body-parser");
const path = require("path");

const app = express();
const PORT = 3000;

// Middleware
app.set("view engine", "ejs");
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

// Temporary storage for posts
let posts = [];
let idCounter = 1;

// Routes
app.get("/", (req, res) => {
  res.render("index", { posts });
});

app.post("/create", (req, res) => {
  const { title, content, author } = req.body;
  const newPost = {
    id: idCounter++,
    title,
    content,
    author,
    createdAt: new Date().toLocaleString()
  };
  posts.push(newPost);
  res.redirect("/");
});

app.get("/edit/:id", (req, res) => {
  const post = posts.find(p => p.id == req.params.id);
  if (!post) return res.send("Post not found");
  res.render("edit", { post });
});

app.post("/update/:id", (req, res) => {
  const { title, content, author } = req.body;
  const post = posts.find(p => p.id == req.params.id);
  if (post) {
    post.title = title;
    post.content = content;
    post.author = author;
  }
  res.redirect("/");
});

app.post("/delete/:id", (req, res) => {
  posts = posts.filter(p => p.id != req.params.id);
  res.redirect("/");
});

// Start server
app.listen(PORT, () => console.log(`✅ Server running at http://localhost:${PORT}`));
