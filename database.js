const sqlite3 = require('sqlite3').verbose()
const db = new sqlite3.Database(':memory:')

db.serialize(() => {
    db.run(`CREATE TABLE lists (
        title TEXT
        )`);

    const stmt = db.prepare('INSERT INTO lists (title) VALUES (?)');

    for (let i = 0; i < 10; i++) {
        stmt.run(`Ipsum ${i}`)
    }

    stmt.finalize();

    db.each('SELECT rowId as id, title FROM lists', (err, row) => {
        console.log(`${row.id}: ${row.title}`);
    });
})

module.exports = db;
