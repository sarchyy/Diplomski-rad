const express = require('express');
const turaController = require('../controllers/turaController');
const router = express.Router();


router.get('/', turaController.getAllTure);
router.post('/', turaController.addTura);
router.put('/:id', turaController.updateTura);
router.delete('/:id', turaController.deleteTura);
router.get('/:id', turaController.getTuraById);


module.exports = router;
