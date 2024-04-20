const express = require('express');
const listController = require('../controllers/listController');

const router = express.Router();

router.get('', listController.getAllLists);
router.get('/:id', listController.getListById); 
router.post('', listController.createList);
router.patch('/:id', listController.updateList);
router.delete('/:id', listController.deleteList);

module.exports = router;