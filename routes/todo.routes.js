const express = require('express');
const router = express.Router();
const todoController = require('../controllers/todo.controller');

router.post('/create', todoController.createTodo);
router.get('/', todoController.getAllTodos);
router.get('/:id', todoController.getTodoById);
router.delete('/:id', todoController.deleteTodo);

module.exports = router