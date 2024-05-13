const Todo = require('../models/todoModel');

const todoController = {
  getAllTodos: (req, res) => {
    Todo.getAllTodos((err, todos) => {
      if (err) {
        console.error(err);
        res.status(500).json({ error: 'Internal Server Error' });
        return;
      } else {
        res.json(todos);
      }
    });
  },

  getAllTodosFromList: (req, res) => {
    const list_id = req.params.list_id;
    Todo.getAllTodosFromList(list_id, (err, list) => {
      if (err) {
        console.error(err);
        res.status(500).json({ error: 'Internal Server Error' });
        return;
      } else {
        res.json(list);
      }
    });
  },

  getTodoById: (req, res) => {
    const id = req.params.id;
    Todo.getTodoById(id, (err, list) => {
      if (err) {
        console.error(err);
        res.status(500).json({ error: 'Internal Server Error' });
        return;
      } else {
        res.json(list);
      }
    });
  },

  createTodo: (req, res) => {
    const list_id = req.params.list_id;
    const text = req.body.text;
    Todo.createTodo(list_id, text, (err, list) => {
      if (err) {
        console.error(err);
        res.status(500).json({ error: 'Internal Server Error' });
        return;
      }
      res.json(list);
    });
  },

  updateTodo: (req, res) => {
    const id = req.params.id;
    const text = req.body.text;
    const is_done = req.body.is_done;
    Todo.updateTodo(id, text, is_done, (err, list) => {
      if (err) {
        console.error(err);
        res.status(500).json({ error: 'Internal Server Error' });
        return;
      }
      res.json(list);
    });
  },

  deleteTodo: (req, res) => {
    const id = req.params.id;
    Todo.deleteTodo(id, (err, list) => {
      if (err) {
        console.error(err);
        res.status(500).json({ error: 'Internal Server Error' });
        return;
      }
      res.json(list);
    });
  }

};

module.exports = todoController;