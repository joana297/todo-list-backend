
const express = require('express');
const todoController = require('../controllers/todoController');

const router = express.Router();

// Routen für To-Do-Listen
router.get('/lists', todoController.getAllLists);
router.post('/lists', todoController.createList);
// Weitere Routen für To-Do-Einträge usw. hier hinzufügen...

module.exports = router;