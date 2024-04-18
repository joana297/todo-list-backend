const db = require('../database');

const Todo = {
  getAllToDos: (listTitle, callback) => {
    db.all('SELECT * FROM lists WHERE title = ?', [listTitle], callback);
  },

  createList: (name, callback) => {
    db.run('INSERT INTO lists (name) VALUES (?)', [name], function (err) {
      callback(err, { id: this.lastID, name });
    });
  },

  // Weitere Funktionen für To-Do-Einträge usw. hier hinzufügen...
};

module.exports = Todo;