const Korisnik = require('../klase/korisnik');
const bcrypt = require('bcrypt');

// GET /korisnik
exports.getAllKorisnici = async (req, res) => {
    try {
        const korisnici = await Korisnik.findAll({ attributes: { exclude: ['lozinka'] } }); // ⬅️
        res.json(korisnici);
    } catch (err) {
        res.status(500).json({ message: 'Greška prilikom dohvatanja korisnika', error: err.message });
    }
};

exports.getKorisnikById = async (req, res) => {
    try {
        const korisnik = await Korisnik.findByPk(req.params.id, { attributes: { exclude: ['lozinka'] } }); // ⬅️
        if (!korisnik) return res.status(404).json({ message: 'Korisnik nije pronađen' });
        res.json(korisnik);
    } catch (err) {
        res.status(500).json({ message: 'Greška prilikom dohvatanja korisnika', error: err.message });
    }
};

exports.addKorisnik = async (req, res) => {
    try {
        const { ime, prezime, email, lozinka, uloga } = req.body;
        if (!ime || !prezime || !email || !lozinka) {
            return res.status(400).json({ message: 'Sva polja su obavezna' });
        }
        const postoji = await Korisnik.findOne({ where: { email } });
        if (postoji) return res.status(409).json({ message: 'Email je već registrovan' }); // ⬅️

        const novi = await Korisnik.create({ ime, prezime, email, lozinka, uloga: uloga || 'korisnik' });
        const { lozinka: _hide, ...data } = novi.get({ plain: true });
        res.status(201).json({ message: 'Korisnik dodat', korisnik: data });
    } catch (err) {
        res.status(500).json({ message: 'Greška prilikom dodavanja korisnika', error: err.message });
    }
};
exports.deleteKorisnik = async (req, res) => {
    try {
        const id = req.params.id;
        const korisnik = await require('../klase/korisnik').findByPk(id);
        if (!korisnik) return res.status(404).json({ message: 'Korisnik nije pronađen' });

        await korisnik.destroy();
        // Može 204 bez tijela ili 200 sa porukom:
        return res.status(204).send();
        // return res.json({ message: 'Korisnik obrisan' });
    } catch (err) {
        return res.status(500).json({ message: 'Greška pri brisanju korisnika', error: err.message });
    }
};

exports.updateKorisnik = async (req, res) => {
    try {
        const { id } = req.params;
        const { ime, prezime, email, lozinka, uloga } = req.body;

        const korisnik = await Korisnik.findByPk(id);
        if (!korisnik) return res.status(404).json({ message: 'Korisnik nije pronađen' });

        // Hook beforeUpdate će heširati ako je lozinka promijenjena
        await korisnik.update({ ime, prezime, email, lozinka, uloga });

        const { lozinka: _hide, ...data } = korisnik.get({ plain: true });
        res.json({ message: 'Korisnik ažuriran', korisnik: data });
    } catch (err) {
        res.status(500).json({ message: 'Greška prilikom ažuriranja', error: err.message });
    }
};

exports.login = async (req, res) => {
    try {
        const { email, lozinka } = req.body;
        const korisnik = await Korisnik.findOne({ where: { email } });
        if (!korisnik) return res.status(401).json({ message: 'Pogrešan email ili lozinka' });

        const ok = await bcrypt.compare(lozinka, korisnik.lozinka);
        if (!ok) return res.status(401).json({ message: 'Pogrešan email ili lozinka' });

        res.json({
            message: 'Prijava uspješna',
            korisnik: {
                korisnikId: korisnik.korisnikId,
                ime: korisnik.ime,
                prezime: korisnik.prezime,
                email: korisnik.email,
                uloga: korisnik.uloga
            }
        });
    } catch (err) {
        res.status(500).json({ message: 'Greška prilikom prijave', error: err.message });
    }
};
