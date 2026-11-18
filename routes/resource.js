const express = require('express');
const router = express.Router();
const apiController = require('../controllers/api');
const mydataController = require('../controllers/mydata');

router.get('/', apiController.api);
router.get('/mydatas', mydataController.mydata_list);
router.post('/mydatas', mydataController.mydata_create_post);
router.get('/mydatas/:id', mydataController.mydata_detail);
router.put('/mydatas/:id', mydataController.mydata_update_put);
router.delete('/mydatas/:id', mydataController.mydata_delete);

module.exports = router;
