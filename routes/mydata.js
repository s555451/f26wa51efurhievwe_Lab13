const express = require('express');
const router = express.Router();
const Mydata = require('../models/mydata');
const mydataController = require('../controllers/mydata');

// Collection listing page.
router.get('/', async function (req, res, next) {
  try {
    const items = await Mydata.find().sort({ createdAt: 1 }).lean();
    res.render('mydata', {
      title: 'My Data Collection',
      items,
      message: req.query.created ? 'New record created successfully.' : ''
    });
  } catch (err) { next(err); }
});

router.get('/create', function (req, res) {
  res.render('create', { title: 'Create a New Record' });
});

router.post('/create', async function (req, res, next) {
  try {
    await Mydata.create({
      name: req.body.name,
      category: req.body.category,
      description: req.body.description
    });
    res.redirect('/mydata?created=1');
  } catch (err) { next(err); }
});

// Detail, update, and delete views use an ID query parameter.
router.get('/detail', mydataController.mydata_detail_page);
router.get('/update', mydataController.mydata_update_page);
router.get('/delete', mydataController.mydata_delete_page);

module.exports = router;
