const express = require('express');
const listController = require('../controllers/listController');

const router = express.Router();

router.get('', listController.getAllLists);
router.get('/2', listController.getAllToDos);
//router.post('/lists', todoController.createList);

module.exports = router;