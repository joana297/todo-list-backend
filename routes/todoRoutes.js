
const express = require('express');
const todoController = require('../controllers/todoController');

const router = express.Router();


router.get('/todos', todoController.getAllTodos);
router.get('/lists/:list_id/todos', todoController.getAllTodosFromList);
router.get('/lists/:list_id/todos/:id', todoController.getTodoById); 
router.post('/lists/:list_id/todos', todoController.createTodo);
router.patch('/lists/:list_id/todos/:id', todoController.updateTodo);
router.delete('/lists/:list_id/todos/:id', todoController.deleteTodo);

module.exports = router;