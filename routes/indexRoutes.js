const express = require('express');
const cors = require('cors');
const listRoutes = require('./listRoutes');
const todoRoutes = require('./todoRoutes');
const notificationRoutes = require('./notificationRoutes');

const router = express.Router();

router.use(cors());

router.use('/lists', listRoutes);
router.use('/todos', todoRoutes);
//router.use('/notifications', notificationRoutes);

module.exports = router;