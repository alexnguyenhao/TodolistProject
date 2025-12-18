const todoService = require("../services/todoService");

class TodoController {
  // @desc    Create a new todo
  // @route   POST /api/todos
  // @access  Private
  async createTodo(req, res) {
    try {
      const todoData = {
        ...req.body,
        user: req.user.id,
      };

      const todo = await todoService.createTodo(todoData);

      res.status(201).json({
        success: true,
        data: todo,
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        error: error.message,
      });
    }
  }

  // @desc    Get all todos for logged in user
  // @route   GET /api/todos
  // @access  Private
  async getTodos(req, res) {
    try {
      const filters = {
        status: req.query.status,
        priority: req.query.priority,
      };

      const todos = await todoService.getTodosByUser(req.user.id, filters);

      res.status(200).json({
        success: true,
        count: todos.length,
        data: todos,
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        error: error.message,
      });
    }
  }

  // @desc    Get a single todo
  // @route   GET /api/todos/:id
  // @access  Private
  async getTodo(req, res) {
    try {
      const todo = await todoService.getTodoById(req.params.id, req.user.id);

      res.status(200).json({
        success: true,
        data: todo,
      });
    } catch (error) {
      res.status(404).json({
        success: false,
        error: error.message,
      });
    }
  }

  // @desc    Update a todo
  // @route   PUT /api/todos/:id
  // @access  Private
  async updateTodo(req, res) {
    try {
      const todo = await todoService.updateTodo(
        req.params.id,
        req.user.id,
        req.body
      );

      res.status(200).json({
        success: true,
        data: todo,
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        error: error.message,
      });
    }
  }

  // @desc    Delete a todo
  // @route   DELETE /api/todos/:id
  // @access  Private
  async deleteTodo(req, res) {
    try {
      const result = await todoService.deleteTodo(req.params.id, req.user.id);

      res.status(200).json({
        success: true,
        data: result,
      });
    } catch (error) {
      res.status(404).json({
        success: false,
        error: error.message,
      });
    }
  }

  // @desc    Get todo statistics
  // @route   GET /api/todos/stats
  // @access  Private
  async getTodoStats(req, res) {
    try {
      const stats = await todoService.getTodoStats(req.user.id);

      res.status(200).json({
        success: true,
        data: stats,
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        error: error.message,
      });
    }
  }
}

module.exports = new TodoController();
