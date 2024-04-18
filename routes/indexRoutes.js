const express = require('express');
const listRoutes = require('./listRoutes');
const todoRoutes = require('./todoRoutes');
const notificationRoutes = require('./notificationRoutes');

const router = express.Router();

router.use('/lists', listRoutes);
router.use('/todos', todoRoutes);
router.use('/notifications', notificationRoutes);

module.exports = router;