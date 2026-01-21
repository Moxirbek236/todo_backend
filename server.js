import express from "express";
import { engine } from "express-handlebars";
import pool from "./database/config.js";

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.engine("hbs", engine({ defaultLayout: false }));
app.set("view engine", "hbs");

app.get("/", (req, res) => {
  res.render("home", { title: "alltodos", todos: pool.getTodos() });
});
app.post("/create-todo", (req, res) => {
  const data = req.body;
  console.log(data);
  
  pool.createTodo(data);
  res.redirect("/");
});
app.post("/update-todo/:id", async (req, res) => {
  const { id } = req.params;
  const { text, completed } = req.body;

  await pool.updateTodo(text, id, completed);
  res.sendStatus(200);
});

app.post("/delete-todo/:id", (req, res) => {
  console.log(req.params.id);
  
  pool.deleteTodo(req.params.id);
  res.redirect("/");
});

app.listen(4000, () => console.log("ishladi"));
