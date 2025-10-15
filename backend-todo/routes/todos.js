const express = require("express");
const router = express.Router();
const Todo = require("../models/Todo");

// Get all todos
router.get("/", async (req, res) => {
  const todos = await Todo.find();
  res.json(todos);
});

// Create a new todo
router.post("/", async (req, res) => {
  const { title } = req.body;
  if (!title) {
    return res.status(400).json({ error: "Title is required" });
  }

  const todo = new Todo({ title });
  await todo.save();
  res.status(201).json(todo);
});

// Update a todo
router.put("/:id", async (req, res) => {
  const { id } = req.params;
  const { title, completed } = req.body;

  const todo = await Todo.findById(id);
  if (!todo) return res.status(404).json({ error: "Todo not found" });

  if (title !== undefined) todo.title = title;
  if (completed !== undefined) todo.completed = completed;

  await todo.save();
  res.json(todo);
});

// Delete a todo
router.delete("/:id", async (req, res) => {
  const { id } = req.params;

  const deleted = await Todo.findByIdAndDelete(id);
  if (!deleted) return res.status(404).json({ error: "Todo not found" });

  res.status(204).send("Delete successfully");
});

module.exports = router;

