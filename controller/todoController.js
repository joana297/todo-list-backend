const Todo = require('../models/todoModel');

const todoController = {
  getAllLists: (req, res) => {
    Todo.getAllLists((err, lists) => {
      if (err) {
        console.error(err);
        res.status(500).json({ error: 'Internal Server Error' });
        return;
      }
      res.json(lists);
    });
  },

  createList: (req, res) => {
    const { name } = req.body;
    Todo.createList(name, (err, list) => {
      if (err) {
        console.error(err);
        res.status(500).json({ error: 'Internal Server Error' });
        return;
      }
      res.json(list);
    });
  },

  // Weitere Controller-Funktionen für To-Do-Einträge usw. hier hinzufügen...
};

module.exports = todoController;