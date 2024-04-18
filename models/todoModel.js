const db = require('../database'); // Annahme: Die Datenbankverbindung ist in database.js definiert

const Todo = {
  getAllLists: (callback) => {
    db.all('SELECT * FROM lists', callback);
  },

  createList: (name, callback) => {
    db.run('INSERT INTO lists (name) VALUES (?)', [name], function (err) {
      callback(err, { id: this.lastID, name });
    });
  },

  // Weitere Funktionen für To-Do-Einträge usw. hier hinzufügen...
};

class User extends Model {}
User.init({
  name: DataTypes.STRING,
  email: DataTypes.STRING,
  password: DataTypes.STRING
}, { sequelize, modelName: 'user' });

module.exports = Todo;