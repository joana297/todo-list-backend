const db = require('../database');

const Todo = {
  getAllTodos: (callback) => {
    db.all('SELECT * FROM todos', callback);
  },

  getAllTodosFromList: (list_id, callback) => {
    db.all('SELECT * FROM todos WHERE list_id = ?', [list_id], callback);
  },

  getTodoById: (id, callback) => {
    db.all('SELECT * FROM todos WHERE id = ?', [id], callback);
  },

  createTodo: (list_id, text, callback) => {
    db.run('INSERT INTO todos (list_id, text) VALUES (?, ?)', [list_id, text], callback);
  },

  updateTodo: (id, text, is_done, callback) => {
    db.run('UPDATE todos SET text = ?, is_done = ? WHERE id = ?', [text, is_done, id], callback);
  },

  deleteTodo: (id, callback) => {
    db.run('DELETE FROM notifications WHERE todo_id = ?', [id], callback);
    db.run('DELETE FROM todos WHERE id = ?', [id], callback);
  }

};

module.exports = Todo;