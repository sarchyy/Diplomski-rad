const Tura = require('../klase/tura');

exports.getAllTure = async (req, res) => {
    try {
        const ture = await Tura.findAll({
            order: [['datum', 'DESC']]
        });
        res.json(ture);
    } catch (err) {
        res.status(500).json({
            message: 'Greška prilikom dohvatanja tura',
            error: err.message
        });
    }
};

exports.addTura = async (req, res) => {
    try {
        const {
            naziv,
            destinacija,
            datum,
            cijena,
            slika,
            opis
        } = req.body;

        if (!naziv || !destinacija || !datum || !cijena || !slika) {
            return res.status(400).json({ message: 'Niste popunili sva polja (uključujući sliku)' });
        }

        const parsedDatum = new Date(datum);
        if (isNaN(parsedDatum.getTime())) {
            return res.status(400).json({ message: 'Neispravan format datuma' });
        }

        const tura = await Tura.create({
            naziv,
            destinacija,
            datum: parsedDatum,
            cijena,
            slika,
            opis
        });

        res.status(201).json({ message: 'Tura uspješno kreirana', tura });
    } catch (err) {
        console.error('Greška prilikom kreiranja ture:', err);
        res.status(500).json({
            message: 'Greška prilikom kreiranja ture',
            error: err.message
        });
    }
};

exports.updateTura = async (req, res) => {
    try {
        const {
            naziv,
            destinacija,
            datum,
            cijena,
            slika,
            opis
        } = req.body;
        const { id } = req.params;

        const tura = await Tura.findByPk(id);
        if (!tura) {
            return res.status(404).json({ message: 'Tura sa ID-jem ' + id + ' ne postoji' });
        }

        const parsedDatum = new Date(datum);
        if (isNaN(parsedDatum.getTime())) {
            return res.status(400).json({ message: 'Neispravan format datuma' });
        }

        const updatedTura = await tura.update({
            naziv,
            destinacija,
            datum: parsedDatum,
            cijena,
            slika,
            opis
        });

        res.status(200).json({ message: 'Tura uspješno ažurirana', updatedTura });
    } catch (err) {
        console.error('Greška prilikom ažuriranja ture:', err);
        res.status(500).json({ message: 'Greška prilikom ažuriranja ture', error: err.message });
    }
};

exports.deleteTura = async (req, res) => {
    try {
        const { id } = req.params;
        const tura = await Tura.findByPk(id);
        if (!tura) {
            return res.status(404).json({ message: 'Tura sa ID-jem ' + id + ' ne postoji' });
        }
        await tura.destroy();
        res.json({ message: 'Tura uspješno obrisana' });
    } catch (err) {
        res.status(500).json({ message: 'Greška prilikom brisanja ture', error: err.message });
    }
};

exports.getTuraById = async (req, res) => {
    try {
        const { id } = req.params;
        const tura = await Tura.findByPk(id);
        if (!tura) {
            return res.status(404).json({ message: 'Tura sa ID-jem ' + id + ' ne postoji' });
        }
        res.json(tura);
    } catch (err) {
        res.status(500).json({ message: 'Greška prilikom dohvatanja ture', error: err.message });
    }
};