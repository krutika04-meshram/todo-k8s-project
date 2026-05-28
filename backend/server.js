const express = require("express");
const cors = require("cors");
const fs = require("fs");

const app = express();
app.use(cors());
app.use(express.json());

const DATA_FILE = "todos.json";

function readTodos() {
  if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(DATA_FILE, "[]");
  }

  const data = fs.readFileSync(DATA_FILE);
  return JSON.parse(data);
}

function saveTodos(todos) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(todos, null, 2));
}

app.get("/api/todos", (req, res) => {
  const todos = readTodos();
  res.json(todos);
});

app.post("/api/todos", (req, res) => {
  const { text } = req.body;

  if (!text) {
    return res.status(400).json({ message: "Todo text is required" });
  }

  const todos = readTodos();

  const newTodo = {
    id: Date.now(),
    text,
    completed: false
  };

  todos.push(newTodo);
  saveTodos(todos);

  res.status(201).json(newTodo);
});

app.put("/api/todos/:id", (req, res) => {
  const id = Number(req.params.id);
  const todos = readTodos();

  const updatedTodos = todos.map(todo =>
    todo.id === id ? { ...todo, completed: !todo.completed } : todo
  );

  saveTodos(updatedTodos);

  res.json({ message: "Todo updated" });
});

app.delete("/api/todos/:id", (req, res) => {
  const id = Number(req.params.id);
  const todos = readTodos();

  const updatedTodos = todos.filter(todo => todo.id !== id);

  saveTodos(updatedTodos);

  res.json({ message: "Todo deleted" });
});

app.get("/", (req, res) => {
  res.send("Todo Backend API is running with JSON file storage");
});

app.listen(5000, () => {
  console.log("Backend running on http://localhost:5000");
});