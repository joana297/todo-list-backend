const express = require('express');
const cors = require('cors');
const app = express();
var db = require("./database.js");
const port = 8080;

app.use(cors());

app.listen(port, () => {
    console.log(`Server running on port ${port}`)
});

// API endpoints
app.get('/', (req, res) => {
    db.selectQuery('SELECT id, title FROM lists')
        .then(row => {
            // Die Ergebnisse der SELECT-Anfrage als JSON zurückgeben
            res.json(row);
        })
        .catch(err => {
            console.error(err);
            res.status(500).json({ error: 'Internal Server Error' });
        });
});

app.route('/lists')
    .get((req, res) => {
        res.json({ "lists": "[{alle Listen}]" })
    })
    .post((req, res) => {
        res.json({ "list": "{neue Liste}" })
    });

app.route('/lists/:id')
    .get((req, res) => {
        res.json({ "id": req.params.id, "title": "Titel der Liste", "items": "[{todo items}]" })
    })
    .put((req, res) => {
        res.send('Update this to do list (e.g. title)')
    })
    .delete((req, res) => {
        res.send('Delete this to do list')
    });

app.route('/lists/:id/todos')
    .get((req, res) => {
        res.send('Get all to dos from the list ' + req.params.id);
    })
    .post((req, res) => {
        res.send('Add a new to do to the list');
    });

app.route('/lists/:listId/todos/:todoId')
    .get((req, res) => {
        res.send('Get this to do item');
    })
    .put((req, res) => {
        res.send('Update this to do item (e.g. title)')
    })
    .delete((req, res) => {
        res.send('Delete this to do item')
    });

app.route('/lists/:listId/todos/:todoId/notifications')
    .get((req, res) => {
        res.send('Get all notifications to this to do item');
    })
    .post((req, res) => {
        res.send('Add a new notification to this to do item');
    });

app.route('/lists/:listId/todos/:todoId/notifications/:noteId')
    .get((req, res) => {
        res.send('Get this notification');
    })
    .put((req, res) => {
        res.send('Update this notification (e.g. date, time)')
    })
    .delete((req, res) => {
        res.send('Delete this notification')
    });

app.route('/notifications')
    .get((req, res) => {
        res.send('Get all notifications');
    });

