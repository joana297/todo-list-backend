const sqlite3 = require('sqlite3').verbose();
//const db = './todo.db';

//const db = new sqlite3.Database(':memory:');
const db = new sqlite3.Database('./test.db');
createTablesInDB(db);
//fillInTestData(db);

/*const db = new sqlite3.Database(':memory:', (err) => {
  if (err) {
    console.error('Could not connect to database: ', err);
  } else {
    console.log('Connected to database');
  }
});*/

function createTablesInDB(db) {
    db.run(`
      CREATE TABLE IF NOT EXISTS lists (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title VARCHAR(50) NOT NULL
      )
    `);

    db.run(`
      CREATE TABLE IF NOT EXISTS todos (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        list_id INTEGER NOT NULL,
        parent_id INTEGER,
        text VARCHAR(50) NOT NULL,
        is_done BOOLEAN,
        FOREIGN KEY (list_id) REFERENCES lists(id),
        FOREIGN KEY (parent_id) REFERENCES todos(id)
      )
    `);

    db.run(`
      CREATE TABLE IF NOT EXISTS notifications (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        list_id INTEGER NOT NULL,
        todo_id INTEGER NOT NULL,
        date_time VARCHAR(50) NOT NULL,
        FOREIGN KEY (list_id) REFERENCES lists(id),
        FOREIGN KEY (todo_id) REFERENCES todos(id)
      )
    `);
}

function fillInTestData(db) {
    db.run(`
    INSERT INTO lists (title) VALUES
    ('To-Do List 1'),
    ('To-Do List 2'),
    ('To-Do List 3')
  `);

    db.run(`
    INSERT INTO todos (list_id, text) VALUES
    ('1', 'My first To Do'),
    ('1', 'Hello World'),
    ('2', 'Test 1'),
    ('3', 'Test 2')
  `);

  db.run(`
    INSERT INTO notifications (list_id, todo_id, date_time) VALUES
    ('1', '1', 'My first Notification'),
    ('1', '1', '22.04.24 23:00'),
    ('1', '2', 'Notification 1'),
    ('2', '3', 'Notification 2')
  `);
}

module.exports = db;