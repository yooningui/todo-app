const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

let todos = [
  { id: 1, text: "Learn React", done: false },
  { id: 2, text: "Prepare for interview", done: false },
];

// Get all todos
app.get('/todos', (req, res) => {
  res.json(todos);
});

// Add new todo
app.post('/todos', (req, res) => {
  const newTodo = { id: Date.now(), text: req.body.text, done: false };
  todos.push(newTodo);
  res.json(newTodo);
});

// Toggle done
app.patch('/todos/:id', (req, res) => {
  const id = parseInt(req.params.id);
  todos = todos.map(todo => 
    todo.id === id ? { ...todo, done: !todo.done } : todo
  );
  res.json(todos);
});

// Delete todo
app.delete('/todos/:id', (req, res) => {
  const id = parseInt(req.params.id);
  todos = todos.filter(todo => todo.id !== id);
  res.json(todos);
});

app.listen(4000, () => console.log("✅ Server running on http://localhost:4000"));
