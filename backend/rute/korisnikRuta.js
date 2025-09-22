const express = require('express');
const korisnikController = require('../controllers/korisnikController');
const router = express.Router();

router.get('/', korisnikController.getAllKorisnici);
router.get('/:id', korisnikController.getKorisnikById);

router.post('/register', korisnikController.addKorisnik);
router.post('/login', korisnikController.login);

router.put('/:id', korisnikController.updateKorisnik);
router.delete('/:id', korisnikController.deleteKorisnik);

module.exports = router;
