const List = require('../models/listModel');

const listController = {
  getAllLists: (req, res) => {
    List.getAllLists((err, lists) => {
      if (err) {
        res.status(500).json({ error: 'Internal Server Error' });
      } else if (lists.length > 0) {
        res.status(200).json({ lists: lists });
      } else {
        res.status(404).json({ error: 'Lists not found', lists: [] });
      }
    });
  },

  getListById: (req, res) => {
    const id = req.params.id;
    List.getListById(id, (err, list) => {
      if (err) {
        res.status(500).json({ error: 'Internal Server Error' });
      } else if (list.length > 0) {
        res.status(200).json({ list: list });
      } else {
        res.status(404).json({ error: 'List not found', list: {} });
      }
    });
  },

  createList: (req, res) => {
    const title = req.body.title;
    List.createList(title, (err) => {
      if (err) {
        console.error(err);
        res.status(500).json({ error: 'Internal Server Error' });
      } else {
        List.getAllLists((err, lists) => {
          if (err) {
            res.status(500).json({ error: 'Internal Server Error' });
          } else if (lists.length > 0) {
            res.status(201).json({ list: lists.at(lists.length - 1) });
          } else {
            res.status(404).json({ error: 'List not found', list: {} });
          }
        });
      }
    });
  },

  updateList: (req, res) => {
    const id = req.params.id;
    const title = req.body.title;

    List.getListById(id, (err, list) => {
      if (err) {
        res.status(500).json({ error: 'Internal Server Error' });
      } else if (list.length > 0) {
        List.updateList(id, title, (err) => {
          if (err) {
            console.error(err);
            res.status(500).json({ error: 'Internal Server Error' });
          } else {
            res.status(200).json({ list: list });
          }
        });
      } else {
        res.status(404).json({ error: 'List not found', list: {} });
      }
    });
  },

  deleteList: (req, res) => {
    const id = req.params.id;

    List.getListById(id, (err, list) => {
      if (err) {
        res.status(500).json({ error: 'Internal Server Error' });
      } else if (list.length > 0) {
        List.deleteList(id, (err) => {
          if (err) {
            console.error(err);
            res.status(500).json({ error: 'Internal Server Error' });
          } else {
            res.status(200);
          }
        });
      } else {
        res.status(404).json({ error: 'List not found', list: {} });
      }
    });
  }
};

module.exports = listController;