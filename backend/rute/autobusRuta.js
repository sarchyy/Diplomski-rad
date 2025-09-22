const express = require('express');
const autobusController = require('../controllers/autobusController');
const router = express.Router();

router.get('/', autobusController.getAllAutobusi);
router.post('/', autobusController.addAutobus);
router.put('/:id', autobusController.updateAutobus);
router.delete('/:id',autobusController.deleteAutobus);
router.get('/:id',autobusController.getAutobusById);

module.exports = router;