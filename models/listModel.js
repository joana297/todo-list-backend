const db = require('../database');

const List = {
  getAllLists: (callback) => {
    db.all('SELECT * FROM lists', callback);
  },

  getListById: (id, callback) => {
    db.all('SELECT * FROM lists WHERE ID = ?', [id], callback);
  },

  createList: (title, callback) => {
    db.run('INSERT INTO lists (title) VALUES (?)', [title], callback);
  }
};

module.exports = List;