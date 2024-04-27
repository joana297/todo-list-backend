const Notification = require('../models/notificationModel');

const notificationController = {
  getAllNotifications: (req, res) => {
    Notification.getAllNotifications((err, lists) => {
      if (err) {
        console.error(err);
        res.status(500).json({ error: 'Internal Server Error' });
        return;
      } else {
        res.json(lists);
      }
    });
  },

  getAllNotificationsFromTodo: (req, res) => {
    const todo_id = req.params.todo_id;
    Notification.getAllNotificationsFromTodo(todo_id, (err, list) => {
      if (err) {
        console.error(err);
        res.status(500).json({ error: 'Internal Server Error' });
        return;
      } else {
        res.json(list);
      }
    });
  },

  getNotificationsById: (req, res) => {
    const id = req.params.id;
    Notification.getNotificationsById(id, (err, list) => {
      if (err) {
        console.error(err);
        res.status(500).json({ error: 'Internal Server Error' });
        return;
      } else {
        res.json(list);
      }
    });
  },

  createNotification: (req, res) => {
    const list_id = req.params.list_id;
    const todo_id = req.params.todo_id;
    const date_time = req.body.date_time;
    Notification.createNotification(list_id, todo_id, date_time, (err, list) => {
      if (err) {
        console.error(err);
        res.status(500).json({ error: 'Internal Server Error' });
        return;
      }
      res.json(list);
    });
  },

  updateNotification: (req, res) => {
    const id = req.params.id;
    const date_time = req.body.date_time;
    Notification.updateNotification(id, date_time, (err, list) => {
      if (err) {
        console.error(err);
        res.status(500).json({ error: 'Internal Server Error' });
        return;
      }
      res.json(list);
    });
  },

  deleteNotification: (req, res) => {
    const id = req.params.id;
    Notification.deleteNotification(id, (err, list) => {
      if (err) {
        console.error(err);
        res.status(500).json({ error: 'Internal Server Error' });
        return;
      }
      res.json(list);
    });
  }

};

module.exports = notificationController;