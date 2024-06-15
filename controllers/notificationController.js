const Notification = require('../models/notificationModel');

const notificationController = {
  getAllNotifications: (req, res) => {
    Notification.getAllNotifications((err, notifications) => {
      if (err) {
        res.status(500).json({ error: 'Internal Server Error' });
      } else if (notifications.length > 0) {
        res.status(200).json({ notifications: notifications });
      } else {
        res.status(404).json({ error: 'Notifications not found', notifications: [] });
      }
    });
  },

  getAllNotificationsFromTodo: (req, res) => {
    const todo_id = req.params.todo_id;
    Notification.getAllNotificationsFromTodo(todo_id, (err, notifications) => {
      if (err) {
        res.status(500).json({ error: 'Internal Server Error' });
      } else if (notifications.length > 0) {
        res.status(200).json({ notifications: notifications });
      } else {
        res.status(404).json({ error: 'Notifications not found', notifications: [] });
      }
    });
  },

  getNotificationById: (req, res) => {
    const id = req.params.id;
    Notification.getNotificationById(id, (err, notification) => {
      if (err) {
        res.status(500).json({ error: 'Internal Server Error' });
      } else if (notification.length > 0) {
        res.status(200).json({ notification: notification });
      } else {
        res.status(404).json({ error: 'Notification not found', notification: {} });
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
        res.status(500).json({ error: 'Internal Server Error' });
      } else {
        Notification.getAllNotificationsFromTodo(todo_id, (err, notifications) => {
          if (err) {
            res.status(500).json({ error: 'Internal Server Error' });
          } else if (notifications.length > 0) {
            res.status(201).json({ notification: notifications.at(notifications.length - 1) });
          } else {
            res.status(404).json({ error: 'Notification not found', notification: {} });
          }
        })
      }
    });
  },

  updateNotification: (req, res) => {
    const id = req.params.id;
    const date_time = req.body.date_time;

    Notification.getNotificationById(id, (err, notification) => {
      if (err) {
        res.status(500).json({ error: 'Internal Server Error' });
      } else if (notification.length > 0) {
        Notification.updateNotification(id, date_time, (err) => {
          if (err) {
            console.error(err);
            res.status(500).json({ error: 'Internal Server Error' });
          } else {
            res.status(200).json({ notification: notification });
          }
        });
      } else {
        res.status(404).json({ error: 'Notification not found', notification: {} });
      }
    });
  },

  deleteNotification: (req, res) => {
    const id = req.params.id;

    Notification.getNotificationById(id, (err, notification) => {
      if (err) {
        res.status(500).json({ error: 'Internal Server Error' });
      } else if (notification.length > 0) {
        Notification.deleteNotification(id, (err) => {
          if (err) {
            console.error(err);
            res.status(500).json({ error: 'Internal Server Error' });
          } else {
            res.status(200);
          }
        });
      } else {
        res.status(404).json({ error: 'Notification not found', notification: {} });
      }
    });
  }

};

module.exports = notificationController;