const db = require('../database');

const Notification = {
  getAllNotifications: (callback) => {
    db.all('SELECT * FROM notifications', callback);
  },

  getAllNotificationsFromTodo: (todo_id, callback) => {
    db.all('SELECT * FROM notifications WHERE todo_id = ?', [todo_id], callback);
  },

  getNotificationsById: (id, callback) => {
    db.all('SELECT * FROM notifications WHERE id = ?', [id], callback);
  },

  createNotification: (todo_id, date_time, callback) => {
    db.run('INSERT INTO notifications (todo_id, date_time) VALUES (?, ?)', [todo_id, date_time], callback);
  },

  updateNotification: (id, date_time, callback) => {
    db.run('UPDATE notifications SET date_time = ? WHERE id = ?', [date_time, id], callback);
  },

  deleteNotification: (id, callback) => {
    db.run('DELETE FROM notifications WHERE id = ?', [id], callback);
  }

};

module.exports = Notification;