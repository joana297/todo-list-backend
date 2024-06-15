const List = require('../models/listModel');

const listController = {
  getAllLists: (res) => {
    List.getAllLists((err, lists) => {
      if (err) {
        res.status(500).json({ error: 'Internal Server Error' });
        return;
      } else if (lists.length > 0) {
        res.status(200).json({ lists: lists });
      } else {
        res.status(404).json({ error: 'Lists not found' });
      }
    });
  },

  getListById: (req, res) => {
    const id = req.params.id;
    List.getListById(id, (err, list) => {
      if (err) {
        res.status(500).json({ error: 'Internal Server Error' });
        return;
      } else if (list.length > 0) {
        res.status(200).json({ list: list });
      } else {
        res.status(404).json({ error: 'List not found' });
      }
    });
  },

  createList: (req, res) => {
    const title = req.body.title;
    List.createList(title, (err) => {
      if (err) {
        console.error(err);
        return res.status(500).json({ error: 'Internal Server Error' });
      }

      List.getAllLists(((err, list) => {
        if (err) {
          return res.status(500).json({ error: 'Internal Server Error' });
        }
        res.status(201).json({ list: list.at(list.length - 1) });
      }));
    });
  },

  updateList: (req, res) => {
    const id = req.params.id;
    const title = req.body.title;

    List.getListById(id, (err, list) => {
      if (err) {
        res.status(500).json({ error: 'Internal Server Error' });
        return;
      } else if (list.length > 0) {
        List.updateList(id, title, (err) => {
          if (err) {
            console.error(err);
            return res.status(500).json({ error: 'Internal Server Error' });
          }
          res.status(200).json({ list: list });
        });
      } else {
        res.status(404).json({ error: 'List not found' });
      }
    });
  },

  deleteList: (req, res) => {
    const id = req.params.id;
    List.deleteList(id, (err) => {
      if (err) {
        console.error(err);
        res.status(500).json({ error: 'Internal Server Error' });
        return;
      }
      res.json();
    });
  }
};

module.exports = listController;