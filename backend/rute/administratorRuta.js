const express = require('express');
const administratorController = require('../controllers/administratorController');
const router = express.Router();

router.get('/', administratorController.getAllAdministratori);
router.post('/', administratorController.addAdministrator);
router.put('/:id', administratorController.updateAdministrator);
router.delete('/:id',administratorController.deleteAdministrator);
router.get('/:id',administratorController.getAdministratorById);

module.exports = router;