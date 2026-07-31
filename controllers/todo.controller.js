const todoService = require('../services/todo.service');

const createTodo = async (req, res) => {
    try {
        const newTodo = await todoService.createTodo(req.body); // Pass the entire request body to the service
        res.status(201).json(newTodo);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

const getAllTodos = async (req, res) => {
    const todos = await todoService.getAllTodos();
    res.status(200).json(todos);
};

const getTodoById = async (req, res) => {
    try {
        const todo = await todoService.getTodoById(req.params.id);
        console.log(todo,'controller')
        res.status(200).json(todo);
    } catch (error) {
        res.status(404).json({ error: error.message });
    }
};

const deleteTodo = async (req, res) => {
    try {
       await todoService.deleteTodo(req.params.id);
       console.log('Delete successful');
        res.status(200).json('Delete sucessful'); 
    } catch (error) {
      console.log(error)
        res.status(404).json({ error: error.message });
    }
};

module.exports = { createTodo, getAllTodos, getTodoById, deleteTodo };