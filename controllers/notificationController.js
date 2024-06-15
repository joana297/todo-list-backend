const Notification = require('../models/notificationModel');

const notificationController = {
  getAllNotifications: (res) => {
    Notification.getAllNotifications((err, notifications) => {
      if (err) {
        res.status(500).json({ error: 'Internal Server Error' });
        return;
      } else if (notifications.length > 0) {
        res.status(200).json({ notifications: notifications });
      } else {
        res.status(404).json({ error: 'Notifications not found' });
      }
    });
  },

  getAllNotificationsFromTodo: (req, res) => {
    const todo_id = req.params.todo_id;
    Notification.getAllNotificationsFromTodo(todo_id, (err, notifications) => {
      if (err) {
        res.status(500).json({ error: 'Internal Server Error' });
        return;
      } else if (notifications.length > 0) {
        res.status(200).json({ notifications: notifications });
      } else {
        res.status(404).json({ error: 'Notifications not found' });
      }
    });
  },

  getNotificationsById: (req, res) => {
    const id = req.params.id;
    Notification.getNotificationsById(id, (err, notification) => {
      if (err) {
        res.status(500).json({ error: 'Internal Server Error' });
        return;
      } else if (notification.length > 0) {
        res.status(200).json({ notification: notification });
      } else {
        res.status(404).json({ error: 'Notification not found' });
      }
    });
  },

  createNotification: (req, res) => {
    const list_id = req.params.list_id;
    const todo_id = req.params.todo_id;
    const date_time = req.body.date_time;
    Notification.createNotification(list_id, todo_id, date_time, (err) => {
      if (err) {
        console.error(err);
        return res.status(500).json({ error: 'Internal Server Error' });
      }
      Notification.getAllNotificationsFromTodo(todo_id, (err, notifications) => {
        if (err) {
          return res.status(500).json({ error: 'Internal Server Error' });
        }
        res.status(201).json({ notification: notifications.at(notifications.length - 1) });
      })
    });
  },

  updateTodo: (req, res) => {
    const id = req.params.id;
    const text = req.body.text;
    const is_done = req.body.is_done;
    Todo.getTodoById(id, (err, todo) => {
      if (err) {
        res.status(500).json({ error: 'Internal Server Error' });
        return;
      } else if (todo.length > 0) {
        Todo.updateTodo(id, text, is_done, (err) => {
          if (err) {
            console.error(err);
            res.status(500).json({ error: 'Internal Server Error' });
            return;
          }
          res.status(200).json({ todo: todo });
        });
      } else {
        res.status(404).json({ error: 'Todo not found' });
      }
    });
  },

  updateNotification: (req, res) => {
    const id = req.params.id;
    const date_time = req.body.date_time;
    Notification.updateNotification(id, date_time, (err, notification) => {
      if (err) {
        res.status(500).json({ error: 'Internal Server Error' });
        return;
      } else if (notification.length > 0) {
        Notification.updateNotification(id, date_time, (err) => {
          if (err) {
            console.error(err);
            res.status(500).json({ error: 'Internal Server Error' });
            return;
          }
          res.status(200).json({ notification: notification });
        });
      } else {
        res.status(404).json({ error: 'Notification not found' });
      }
    });
  },

  deleteNotification: (req, res) => {
    const id = req.params.id;
    Notification.deleteNotification(id, (err) => {
      if (err) {
        console.error(err);
        res.status(500).json({ error: 'Internal Server Error' });
        return;
      }
      res.json();
    });
  }

};

module.exports = notificationController;