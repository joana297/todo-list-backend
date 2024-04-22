const express = require('express');
const notificationController = require('../controllers/notificationController');

const router = express.Router();

router.get('/notifications', notificationController.getAllNotifications);
router.get('/lists/:list_id/todos/:todo_id/notifications/:id', notificationController.getNotificationsById);
router.get('/lists/:list_id/todos/:todo_id/notifications', notificationController.getAllNotificationsFromTodo); 
router.post('/lists/:list_id/todos/:todo_id/notifications', notificationController.createNotification);
router.patch('/lists/:list_id/todos/:todo_id/notifications/:id', notificationController.updateNotification);
router.delete('/lists/:list_id/todos/:todo_id/notifications/:id', notificationController.deleteNotification);

module.exports = router;