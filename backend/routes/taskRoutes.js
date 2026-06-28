const express = require("express");
const mongoose = require("mongoose");
const {
  getTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
} = require("../controllers/taskController");

const router = express.Router();

const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

const validateObjectId = (req, res, next) => {
  const { id } = req.params;

  if (!mongoose.isValidObjectId(id)) {
    return res.status(400).json({ success: false, message: "Invalid task ID." });
  }

  next();
};

router.get("/", asyncHandler(getTasks));
router.get("/:id", validateObjectId, asyncHandler(getTaskById));
router.post("/", asyncHandler(createTask));
router.put("/:id", validateObjectId, asyncHandler(updateTask));
router.delete("/:id", validateObjectId, asyncHandler(deleteTask));

module.exports = router;
