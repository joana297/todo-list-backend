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

  getListById: (req, res) => {
    const id = req.params.id;
    List.getListById(id, (err, list) => {
      if (err) {
        console.error(err);
        res.status(500).json({ error: 'Internal Server Error' });
        return;
      } else {
        res.json(list);
      }
    });
  },

  createList: (req, res) => {
    const title = req.body.title;
    List.createList(title, (err, list) => {
      if (err) {
        console.error(err);
        res.status(500).json({ error: 'Internal Server Error' });
        return;
      }
      res.json(list);
    });
  },

  updateList: (req, res) => {
    const id = req.params.id;
    const title = req.body.title;
    List.updateList(id, title, (err, list) => {
      if (err) {
        console.error(err);
        res.status(500).json({ error: 'Internal Server Error' });
        return;
      }
      res.json(list);
    });
  },

  deleteList: (req, res) => {
    const id = req.params.id;
    List.deleteList(id, (err, list) => {
      if (err) {
        console.error(err);
        res.status(500).json({ error: 'Internal Server Error' });
        return;
      }
      res.json(list);
    });
  }

};

module.exports = listController;