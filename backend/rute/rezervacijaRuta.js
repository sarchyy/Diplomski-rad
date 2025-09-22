const express = require('express');
const router = express.Router();
const rezervacijaController = require('../controllers/rezervacijaController');

router.get('/', rezervacijaController.getAllRezervacije);
router.get('/:id', rezervacijaController.getRezervacijaById);
router.get('/korisnik/:id', rezervacijaController.getRezervacijeByKorisnik);
router.post('/', rezervacijaController.addRezervacija);
router.put('/:id', rezervacijaController.updateRezervacija);
router.delete('/:id', rezervacijaController.deleteRezervacija);

module.exports = router;
