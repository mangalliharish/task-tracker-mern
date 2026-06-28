const Task = require("../models/Task");

// Get all tasks sorted by newest first.
const getTasks = async (req, res) => {
  try {
    const tasks = await Task.find().sort({ createdAt: -1 });
    return res.status(200).json({ success: true, data: tasks });
  } catch (error) {
    console.error("getTasks error:", error);
    return res.status(500).json({ success: false, message: "Unable to retrieve tasks." });
  }
};

// Get a single task by its ID.
const getTaskById = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ success: false, message: "Task not found." });
    }

    return res.status(200).json({ success: true, data: task });
  } catch (error) {
    console.error("getTaskById error:", error);
    if (error.name === "CastError") {
      return res.status(400).json({ success: false, message: "Invalid task ID." });
    }
    return res.status(500).json({ success: false, message: "Unable to retrieve the task." });
  }
};

// Create a new task.
const createTask = async (req, res) => {
  try {
    const { title, description, priority, status, dueDate } = req.body;

    if (!title || !title.trim()) {
      return res.status(400).json({ success: false, message: "Title is required." });
    }

    const task = await Task.create({
      title: title.trim(),
      description: description?.trim() || "",
      priority,
      status,
      dueDate: dueDate ? new Date(dueDate) : undefined,
    });

    return res.status(201).json({ success: true, data: task });
  } catch (error) {
    console.error("createTask error:", error);
    if (error.name === "ValidationError") {
      const messages = Object.values(error.errors).map((err) => err.message);
      return res.status(400).json({ success: false, message: messages.join(" ") });
    }
    return res.status(500).json({ success: false, message: "Unable to create task." });
  }
};

// Update a task by ID.
const updateTask = async (req, res) => {
  try {
    const updateData = {
      ...req.body,
      title: req.body.title?.trim(),
      description: req.body.description?.trim(),
      dueDate: req.body.dueDate ? new Date(req.body.dueDate) : undefined,
    };

    const updatedTask = await Task.findByIdAndUpdate(req.params.id, updateData, {
      new: true,
      runValidators: true,
      context: "query",
    });

    if (!updatedTask) {
      return res.status(404).json({ success: false, message: "Task not found." });
    }

    return res.status(200).json({ success: true, data: updatedTask });
  } catch (error) {
    console.error("updateTask error:", error);
    if (error.name === "CastError") {
      return res.status(400).json({ success: false, message: "Invalid task ID." });
    }
    if (error.name === "ValidationError") {
      const messages = Object.values(error.errors).map((err) => err.message);
      return res.status(400).json({ success: false, message: messages.join(" ") });
    }
    return res.status(500).json({ success: false, message: "Unable to update task." });
  }
};

// Delete a task by ID.
const deleteTask = async (req, res) => {
  try {
    const deletedTask = await Task.findByIdAndDelete(req.params.id);

    if (!deletedTask) {
      return res.status(404).json({ success: false, message: "Task not found." });
    }

    return res.status(200).json({ success: true, message: "Task deleted successfully." });
  } catch (error) {
    console.error("deleteTask error:", error);
    if (error.name === "CastError") {
      return res.status(400).json({ success: false, message: "Invalid task ID." });
    }
    return res.status(500).json({ success: false, message: "Unable to delete task." });
  }
};

module.exports = {
  getTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
};
