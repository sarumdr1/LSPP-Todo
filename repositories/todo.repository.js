const Todo = require("../models/todo.model");

class TodoRepository {
  async findAll() {
    return await Todo.find().sort({ createdAt: -1 });
  }
  async findById(id) {
    return await Todo.findById(id);
  }
  async create(data) {
    return await new Todo(data).save();
  }
  async update(id, data) {
    return await Todo.findByIdAndUpdate(id, data, { new: true });
  }
  async delete(id) {
    return await Todo.findByIdAndDelete(id);
  }
}

module.exports = new TodoRepository();
