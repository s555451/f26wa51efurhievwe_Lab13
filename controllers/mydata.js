const mongoose = require('mongoose');
const Mydata = require('../models/mydata');

// Return every record in the collection.
exports.mydata_list = async function (req, res) {
  try {
    const documents = await Mydata.find().sort({ createdAt: 1 });
    res.json(documents);
  } catch (err) {
    res.status(500).json({ error: 'Unable to retrieve records.' });
  }
};

// Create a record.
exports.mydata_create_post = async function (req, res) {
  try {
    const { name, category, description } = req.body;
    const newDocument = await Mydata.create({ name, category, description });
    res.status(201).json(newDocument);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Return one record by MongoDB ID.
exports.mydata_detail = async function (req, res) {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ error: 'Invalid record ID.' });
  }
  try {
    const result = await Mydata.findById(req.params.id);
    if (!result) {
      return res.status(404).json({ error: `Mydata record ${req.params.id} not found.` });
    }
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: 'Unable to retrieve the requested record.' });
  }
};

// Update one record by MongoDB ID.
exports.mydata_update_put = async function (req, res) {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ error: 'Invalid record ID.' });
  }
  try {
    const record = await Mydata.findById(req.params.id);
    if (!record) {
      return res.status(404).json({ error: `Mydata record ${req.params.id} not found.` });
    }

    for (const field of ['name', 'category', 'description']) {
      if (req.body[field] !== undefined) record[field] = req.body[field];
    }

    const updated = await record.save();
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Delete one record by MongoDB ID and return the removed document.
exports.mydata_delete = async function (req, res) {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ error: 'Invalid record ID.' });
  }
  try {
    const removed = await Mydata.findByIdAndDelete(req.params.id);
    if (!removed) {
      return res.status(404).json({ error: `Mydata record ${req.params.id} not found.` });
    }
    res.json(removed);
  } catch (err) {
    res.status(500).json({ error: 'Unable to delete the requested record.' });
  }
};

// Render a single-record detail page.
exports.mydata_detail_page = async function (req, res, next) {
  try {
    if (!mongoose.isValidObjectId(req.query.id)) {
      return res.status(404).render('error', { message: 'Record not found', error: {} });
    }
    const item = await Mydata.findById(req.query.id).lean();
    if (!item) return res.status(404).render('error', { message: 'Record not found', error: {} });
    res.render('detail', { title: 'Record Details', item });
  } catch (err) { next(err); }
};

// Render the update form for one record.
exports.mydata_update_page = async function (req, res, next) {
  try {
    if (!mongoose.isValidObjectId(req.query.id)) {
      return res.status(404).render('error', { message: 'Record not found', error: {} });
    }
    const item = await Mydata.findById(req.query.id).lean();
    if (!item) return res.status(404).render('error', { message: 'Record not found', error: {} });
    res.render('update', { title: 'Update Record', item });
  } catch (err) { next(err); }
};

// Render the delete confirmation page for one record.
exports.mydata_delete_page = async function (req, res, next) {
  try {
    if (!mongoose.isValidObjectId(req.query.id)) {
      return res.status(404).render('error', { message: 'Record not found', error: {} });
    }
    const item = await Mydata.findById(req.query.id).lean();
    if (!item) return res.status(404).render('error', { message: 'Record not found', error: {} });
    res.render('delete', { title: 'Delete Record', item });
  } catch (err) { next(err); }
};
