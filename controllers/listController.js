const List = require('../models/listModel');

const listController = {
  getAllLists: (req, res) => {
    List.getAllLists((err, lists) => {
      if (err) {
        console.error(err);
        res.status(500).json({ error: 'Internal Server Error' });
        return;
      } else {
        res.json(lists);
      }
    });
  },

  getAllToDos: (req, res) => {
    List.getAllToDos('1', (err, lists) => {
      if (err) {
        console.error(err);
        res.status(500).json({ error: 'Internal Server Error' });
        return;
      } else {
        res.json(lists);
      }
    });
  },

  /*createList: (req, res) => {
    const { name } = req.body;
    Todo.createList(name, (err, list) => {
      if (err) {
        console.error(err);
        res.status(500).json({ error: 'Internal Server Error' });
        return;
      }
      res.json(list);
    });
  },*/

};

module.exports = listController;