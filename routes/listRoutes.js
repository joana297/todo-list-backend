const express = require('express');
const listController = require('../controllers/listController');

const router = express.Router();

router.get('/lists', listController.getAllLists);
router.get('/lists/:id', listController.getListById); 
router.post('/lists', listController.createList);
router.patch('/lists/:id', listController.updateList);
router.delete('/lists/:id', listController.deleteList);

module.exports = router;