const Todo = require('../models/todoModel');

const todoController = {
  getAllTodos: (req, res) => {
    Todo.getAllTodos((err, todos) => {
      if (err) {
        res.status(500).json({ error: 'Internal Server Error' });
      } else if (todos.length > 0) {
        res.status(200).json({ todos: todos });
      } else {
        res.status(404).json({ error: 'Todos not found', todos: [] });
      }
    });
  },

  getAllTodosFromList: (req, res) => {
    const list_id = req.params.list_id;
    Todo.getAllTodosFromList(list_id, (err, todos) => {
      if (err) {
        res.status(500).json({ error: 'Internal Server Error' });
      } else if (todos.length > 0) {
        res.status(200).json({ todos: todos });
      } else {
        res.status(404).json({ error: 'Todos not found', todos: [] });
      }
    });
  },

  getTodoById: (req, res) => {
    const id = req.params.id;
    Todo.getTodoById(id, (err, todo) => {
      if (err) {
        res.status(500).json({ error: 'Internal Server Error' });
      } else if (todo.length > 0) {
        res.status(200).json({ todo: todo });
      } else {
        res.status(404).json({ error: 'Todo not found', todo: {} });
      }
    });
  },

  createTodo: (req, res) => {
    const list_id = req.params.list_id;
    const text = req.body.text;
    Todo.createTodo(list_id, text, (err) => {
      if (err) {
        console.error(err);
        res.status(500).json({ error: 'Internal Server Error' });
      } else {
        Todo.getAllTodosFromList(list_id, (err, todos) => {
          if (err) {
            res.status(500).json({ error: 'Internal Server Error' });
          } else if (todos.length > 0) {
            res.status(201).json({ todo: todos.at(todos.length - 1) });
          } else {
            res.status(404).json({ error: 'Todos not found', todo: {} });
          }
        })
      }
    });
  },

  updateTodo: (req, res) => {
    const id = req.params.id;
    const text = req.body.text;
    const is_done = req.body.is_done;

    Todo.getTodoById(id, (err, todo) => {
      if (err) {
        res.status(500).json({ error: 'Internal Server Error' });
      } else if (todo.length > 0) {
        Todo.updateTodo(id, text, is_done, (err) => {
          if (err) {
            console.error(err);
            res.status(500).json({ error: 'Internal Server Error' });
          } else {
            res.status(200).json({ todo: todo });
          }
        });
      } else {
        res.status(404).json({ error: 'Todo not found', todo: {} });
      }
    });
  },

  deleteTodo: (req, res) => {
    const id = req.params.id;
    Todo.getTodoById(id, (err, todo) => {
      if (err) {
        res.status(500).json({ error: 'Internal Server Error' });
      } else if (todo.length > 0) {
        Todo.deleteTodo(id, (err) => {
          if (err) {
            console.error(err);
            res.status(500).json({ error: 'Internal Server Error' });
          } else {
            res.status(200);
          }
        });
      } else {
        res.status(404).json({ error: 'Todo not found', todo: {} });
      }
    });
  }
};

module.exports = todoController;