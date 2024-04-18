const sqlite3 = require('sqlite3').verbose();
//const db = './todo.db';

const db = new sqlite3.Database(':memory:');
/*const db = new sqlite3.Database(':memory:', (err) => {
  if (err) {
    console.error('Could not connect to database: ', err);
  } else {
    console.log('Connected to database');
  }
});*/

db.run(`
      CREATE TABLE lists (
        ID INTEGER PRIMARY KEY AUTOINCREMENT,
        title VARCHAR(50) NOT NULL
      )
    `);

db.run(`
      CREATE TABLE todos (
        ID INTEGER PRIMARY KEY AUTOINCREMENT,
        list_id INTEGER NOT NULL,
        parent_id INTEGER,
        text TEXT NOT NULL,
        is_done BOOLEAN,
        FOREIGN KEY (list_id) REFERENCES lists(id)
        FOREIGN KEY (parent_id) REFERENCES todos(id)
      )
    `);

db.run(`
      CREATE TABLE notifications (
        ID INTEGER PRIMARY KEY AUTOINCREMENT,
        todo_id INTEGER NOT NULL,
        date_time TEXT NOT NULL,
        FOREIGN KEY (todo_id) REFERENCES todos(id)
      )
    `);

module.exports = db;