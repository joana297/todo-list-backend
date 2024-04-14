const express = require('express')
const app = express()
const port = 8080

app.get('/', (req, res) => {
    res.send('Hello World!')
})

app.route('/lists')
    .get((req, res) => {
        res.send('Get all to do lists');
    })
    .post((req, res) => {
        res.send('Add a new to do list');
    });

app.route('/lists/:id')
    .get((req, res) => {
        res.send('Get this to do list');
    })
    .put((req, res) => {
        res.send('Update this to do list (e.g. title)')
    })
    .delete((req, res) => {
        res.send('Delete this to do list')
    });

app.route('/lists/:id/todos')
    .get((req, res) => {
        res.send('Get all to dos from the lists');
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

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})