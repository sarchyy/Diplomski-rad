const Rezervacija = require('../klase/rezervacija');
const Korisnik = require('../klase/korisnik');
const Tura = require('../klase/tura');


exports.getAllRezervacije = async (req, res) => {
    try {
        const rezervacije = await Rezervacija.findAll({ include: [Tura, Korisnik] });
        res.json(rezervacije);
    } catch (err) {
        res.status(500).json({ message: 'Greška prilikom dohvatanja rezervacija', error: err.message });
    }
};

exports.addRezervacija = async (req, res) => {
    try {
        const { korisnikId, turaId, datumRezervacije } = req.body;
        if (!korisnikId || !turaId || !datumRezervacije)
            return res.status(400).json({ message: 'Niste popunili sva polja' });

        const parsedDate = new Date(datumRezervacije);
        if (isNaN(parsedDate.getTime()))
            return res.status(400).json({ message: 'Neispravan format datuma' });

        const korisnik = await Korisnik.findByPk(korisnikId);
        if (!korisnik)
            return res.status(404).json({ message: `Korisnik ${korisnikId} ne postoji` });

        const tura = await Tura.findByPk(turaId);
        if (!tura)
            return res.status(404).json({ message: `Tura ${turaId} ne postoji` });

        const nova = await Rezervacija.create({
            korisnikId,
            turaId,
            datumRezervacije: parsedDate
        });

        res.status(201).json({ message: 'Rezervacija uspješno kreirana', rezervacija: nova });
    } catch (err) {
        res.status(500).json({ message: 'Greška prilikom kreiranja rezervacije', error: err.message });
    }
};

exports.updateRezervacija = async (req, res) => {
    try {
        const { id } = req.params;
        const { korisnikId, turaId, datumRezervacije } = req.body;

        const rezervacija = await Rezervacija.findByPk(id);
        if (!rezervacija)
            return res.status(404).json({ message: `Rezervacija ${id} ne postoji` });

        const parsedDate = new Date(datumRezervacije);
        if (isNaN(parsedDate.getTime()))
            return res.status(400).json({ message: 'Neispravan format datuma' });

        await rezervacija.update({ korisnikId, turaId, datumRezervacije: parsedDate });
        res.status(200).json({ message: 'Rezervacija ažurirana', rezervacija });
    } catch (err) {
        res.status(500).json({ message: 'Greška prilikom ažuriranja', error: err.message });
    }
};

exports.deleteRezervacija = async (req, res) => {
    try {
        const { id } = req.params;
        const rezervacija = await Rezervacija.findByPk(id);
        if (!rezervacija)
            return res.status(404).json({ message: `Rezervacija ${id} ne postoji` });

        await rezervacija.destroy();
        res.status(204).send();
    } catch (err) {
        res.status(500).json({ message: 'Greška pri brisanju rezervacije', error: err.message });
    }
};

exports.getRezervacijaById = async (req, res) => {
    try {
        const { id } = req.params;
        if (isNaN(id))
            return res.status(400).json({ message: 'Neispravan ID' });

        const rezervacija = await Rezervacija.findByPk(id);
        if (!rezervacija)
            return res.status(404).json({ message: `Rezervacija ${id} ne postoji` });

        res.json(rezervacija);
    } catch (err) {
        res.status(500).json({ message: 'Greška pri dohvatu rezervacije', error: err.message });
    }
};

exports.getRezervacijeByKorisnik = async (req, res) => {
    try {
        const { id } = req.params;

        const rezervacije = await Rezervacija.findAll({
            where: { korisnikId: id },
            include: [{ model: Tura }]
        });

        res.json(rezervacije);
    } catch (err) {
        res.status(500).json({ message: 'Greška pri dohvatu rezervacija korisnika', error: err.message });
    }
};
