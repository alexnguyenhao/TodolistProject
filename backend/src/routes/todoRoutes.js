const express = require("express");
const { body } = require("express-validator");
const todoController = require("../controllers/todoController");
const authMiddleware = require("../middleware/authMiddleware");
const validate = require("../middleware/validate");

const router = express.Router();

// All routes are protected
router.use(authMiddleware);

// Get statistics (must be before /:id to avoid conflicts)
router.get("/stats", todoController.getTodoStats);

// Create a new todo
router.post(
  "/",
  [
    body("title").trim().notEmpty().withMessage("Title is required"),
    body("status")
      .optional()
      .isIn(["pending", "in-progress", "completed"])
      .withMessage("Invalid status"),
    body("priority")
      .optional()
      .isIn(["low", "medium", "high"])
      .withMessage("Invalid priority"),
    validate,
  ],
  todoController.createTodo
);

// Get all todos
router.get("/", todoController.getTodos);

// Get a single todo
router.get("/:id", todoController.getTodo);

// Update a todo
router.put(
  "/:id",
  [
    body("title")
      .optional()
      .trim()
      .notEmpty()
      .withMessage("Title cannot be empty"),
    body("status")
      .optional()
      .isIn(["pending", "in-progress", "completed"])
      .withMessage("Invalid status"),
    body("priority")
      .optional()
      .isIn(["low", "medium", "high"])
      .withMessage("Invalid priority"),
    validate,
  ],
  todoController.updateTodo
);

// Delete a todo
router.delete("/:id", todoController.deleteTodo);

module.exports = router;
