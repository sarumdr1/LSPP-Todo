const todoRepository = require('../repositories/todo.repository');

const createTodo = (data) => {
    if (!data.title) {
        throw new Error('Title is required');
    }
    const newTodo = {
        id: Date.now().toString(), // Simple ID generation
        title:data.title,
        description: data.description || '',
        author:data.author || 'Anonymous',
        completed: data.completed || false,
        createdAt: new Date()
    };

    return todoRepository.create(newTodo);
};

const getAllTodos = async () => {
    const datas = await todoRepository.findAll();
    return datas;
};

const getTodoById = async (id) => {
  console.log('id', id);
    const todo = await todoRepository.findById(id);
    console.log('todo', todo);
    if (!todo) {
        throw new Error(`Todo with ID ${id} not found`);
    }
    return todo;
};

const deleteTodo = async (id) => {
    // Check if it exists first (Business logic!)
    await getTodoById(id); 
    await todoRepository.delete(id);
};

module.exports = { createTodo, getAllTodos, getTodoById, deleteTodo };