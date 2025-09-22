const express = require('express');
const recenzijaController = require('../controllers/recenzijaController');
const router = express.Router();

router.get('/', recenzijaController.getAllRecenzije);
router.post('/', recenzijaController.addRecenzija);
router.put('/:id', recenzijaController.updateRecenzija);
router.delete('/:id',recenzijaController.deleteRecenzija);
router.get('/:id',recenzijaController.getRecenzijaById);

module.exports = router;