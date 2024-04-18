const db = require('../database');

const List = {
  getAllLists: (callback) => {
    db.all('SELECT * FROM lists', callback);
  },

  getAllToDos: (id, callback) => {
    db.all('SELECT * FROM todos WHERE list_id = ?', [id], callback);
  },


  /*createList: (name, callback) => {
    db.run('INSERT INTO lists (name) VALUES (?)', [name], function (err) {
      callback(err, { id: this.lastID, name });
    });
  },*/

};

module.exports = List;