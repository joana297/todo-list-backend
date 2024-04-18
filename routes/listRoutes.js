const express = require('express');
const listController = require('../controllers/listController');

const router = express.Router();


router.get('/lists', () => {listController.getAllLists(), console.log("Hi 2");});
//router.post('/lists', todoController.createList);

module.exports = router;