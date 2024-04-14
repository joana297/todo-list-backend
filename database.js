const sqlite3 = require('sqlite3').verbose()
const db = new sqlite3.Database(':memory:')

db.serialize(() => {
    db.run(`CREATE TABLE lists (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT
        )`);

    const stmt = db.prepare('INSERT INTO lists (title) VALUES (?)');

    for (let i = 0; i < 10; i++) {
        stmt.run(`Ipsum ${i}`)
    }
    stmt.finalize();
})

// Funktion zum Ausführen einer SELECT-Abfrage und Rückgabe der Ergebnisse
function selectQuery(sql, params = []) {
    return new Promise((resolve, reject) => {
        db.all(sql, params, (err, rows) => {
            if (err) {
                reject(err);
                return;
            }
            resolve(rows);
        });
        db.close();
    });
}

module.exports = {
    selectQuery
};
