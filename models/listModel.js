const db = require('../database');

const List = {
  getAllLists: (callback) => {
    db.all('SELECT * FROM lists', callback);
  },

  getListById: (id, callback) => {
    db.all('SELECT * FROM lists WHERE id = ?', [id], callback);
  },

  createList: (title, callback) => {
    db.run('INSERT INTO lists (title) VALUES (?)', [title], callback);
  },

  updateList: (id, title, callback) => {
    db.run('UPDATE lists SET title = ? WHERE id = ?', [title, id], callback);
  },

  deleteList: (id, callback) => {
    db.run('DELETE FROM notifications WHERE list_id = ?', [id], callback);
    db.run('DELETE FROM todos WHERE list_id = ?', [id], callback);
    db.run('DELETE FROM lists WHERE id = ?', [id], callback);
  }

};

module.exports = List;