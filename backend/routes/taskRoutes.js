const express = require("express");
const protect = require("../middleware/authMiddleware");
const {
  createTask,
  getMyTasks,
  updateTask,
  updateTaskStatus,
  deleteTask,
} = require("../controllers/taskController");


const router = express.Router();

router.post("/", protect, createTask);
router.get("/", protect, getMyTasks);
router.put("/:id", protect, updateTask);
router.patch("/:id/status", protect, updateTaskStatus);
router.delete("/:id", protect, deleteTask);

module.exports = router;