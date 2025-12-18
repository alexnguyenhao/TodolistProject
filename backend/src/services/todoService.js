const Todo = require("../models/Todo");

class TodoService {
  // Create a new todo
  async createTodo(todoData) {
    try {
      const todo = await Todo.create(todoData);
      return todo;
    } catch (error) {
      throw error;
    }
  }

  // Get all todos for a user
  async getTodosByUser(userId, filters = {}) {
    try {
      const query = { user: userId };

      if (filters.status) {
        query.status = filters.status;
      }

      if (filters.priority) {
        query.priority = filters.priority;
      }

      const todos = await Todo.find(query).sort({ createdAt: -1 });
      return todos;
    } catch (error) {
      throw error;
    }
  }

  // Get a single todo by ID
  async getTodoById(todoId, userId) {
    try {
      const todo = await Todo.findOne({ _id: todoId, user: userId });
      if (!todo) {
        throw new Error("Todo not found");
      }
      return todo;
    } catch (error) {
      throw error;
    }
  }

  // Update a todo
  async updateTodo(todoId, userId, updateData) {
    try {
      const todo = await Todo.findOneAndUpdate(
        { _id: todoId, user: userId },
        updateData,
        { new: true, runValidators: true }
      );

      if (!todo) {
        throw new Error("Todo not found");
      }

      return todo;
    } catch (error) {
      throw error;
    }
  }

  // Delete a todo
  async deleteTodo(todoId, userId) {
    try {
      const todo = await Todo.findOneAndDelete({ _id: todoId, user: userId });

      if (!todo) {
        throw new Error("Todo not found");
      }

      return { message: "Todo deleted successfully" };
    } catch (error) {
      throw error;
    }
  }

  // Get todo statistics
  async getTodoStats(userId) {
    try {
      const stats = await Todo.aggregate([
        { $match: { user: userId } },
        {
          $group: {
            _id: "$status",
            count: { $sum: 1 },
          },
        },
      ]);

      return stats;
    } catch (error) {
      throw error;
    }
  }
}

module.exports = new TodoService();
