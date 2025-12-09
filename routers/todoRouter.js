const express = require("express");
const router = express.Router();
const Todo = require("../models/Todo");

// Get all todos
router.get("/", async (req, res) => {
  try {
    const todos = await Todo.find().sort({ createdAt: -1 });
    res.status(200).json(todos);
  } catch (error) {
    console.error("Error fetching todos:", error);
    res.status(500).json({ error: "Failed to fetch todos" });
  }
});

// Create a new todo
router.post("/", async (req, res) => {
  try {
    const { content, title } = req.body; // title 필드 추가

    // At least title or content must be provided
    if (
      (!title || title.trim() === "") &&
      (!content || content.trim() === "")
    ) {
      return res.status(400).json({ error: "Title or content is required" });
    }

    const todo = new Todo({
      content: content ? content.trim() : "", // content가 없으면 빈 문자열
      title: title ? title.trim() : "Untitled", // title이 있으면 사용, 없으면 "Untitled"
    });

    const savedTodo = await todo.save();
    res.status(201).json(savedTodo);
  } catch (error) {
    console.error("Error creating todo:", error);
    res.status(500).json({ error: "Failed to create todo" });
  }
});

// Update a todo
router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { content, title, pinned, completed } = req.body; // title, completed 필드 추가

    const updateData = {};

    // content 필드가 제공되면 추가 (빈 문자열도 허용)
    if (content !== undefined) {
      updateData.content = content.trim();
    }

    // title 필드가 제공되면 추가
    if (title !== undefined) {
      updateData.title = title.trim();
    }

    // pinned 필드가 제공되면 추가
    if (pinned !== undefined) {
      updateData.pinned = pinned;
    }

    // completed 필드가 제공되면 추가
    if (completed !== undefined) {
      updateData.completed = completed;
    }

    const todo = await Todo.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true,
    });

    if (!todo) {
      return res.status(404).json({ error: "Todo not found" });
    }

    res.status(200).json(todo);
  } catch (error) {
    console.error("Error updating todo:", error);
    if (error.name === "CastError") {
      return res.status(400).json({ error: "Invalid todo ID" });
    }
    res.status(500).json({ error: "Failed to update todo" });
  }
});

// Delete a todo
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const todo = await Todo.findByIdAndDelete(id);

    if (!todo) {
      return res.status(404).json({ error: "Todo not found" });
    }

    res.status(200).json({ message: "Todo deleted successfully", todo });
  } catch (error) {
    console.error("Error deleting todo:", error);
    if (error.name === "CastError") {
      return res.status(400).json({ error: "Invalid todo ID" });
    }
    res.status(500).json({ error: "Failed to delete todo" });
  }
});

module.exports = router;
