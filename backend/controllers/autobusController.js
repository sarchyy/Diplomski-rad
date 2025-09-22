const autobus = require('../klase/autobus');
const Tura = require("../klase/tura");

exports.getAllAutobusi =async (req, res) => {
    try{
        const autobusi=await Autobus.findAll();
        res.json(autobusi);
    } catch (err){
        res.status(500).json({message:'Greška prilikom dohvatanja autobusa',error:err.message});
    }
};


exports.addAutobus = async (req, res) => {
    try {
        const {rezervacija, brojMjesta, vozac} = req.body;
        if (!rezervacija || !brojMjesta || !vozac) {
            return res.status(400).json({message: 'Sva polja moraju biti popunjena'});
        }
        console.log('Podaci za dodavanje autobusa:', req.body);

        const autobus = await Autobus.create({rezervacija, brojMjesta, vozac});
        console.log('Dodat autobus:', autobus);
    }catch (err){
        res.status(201).json('Greška prilikom dodavanja autobusa',err);
        res.status(500).json({
            message:'Greška prilikom dodavanja autobusa',
            error:err.message
        });
    }
};

exports.updateAutobus = async (req, res) => {
    try {
        const { rezervacija,brojMjesta,vozac} = req.body;
        const { id } = req.params;


        const autobus = await Autobus.findByPk(id);
        if (!tura) {
            return res.status(404).json({ message: 'Autobus sa ID-jem ' + id + ' ne postoji' });
        }
        const updatedAutobus = await autobus.update({
         rezervacija,brojMjesta,vozac
        });

        res.status(200).json({ message: 'Autobus uspješno ažuriran', updatedAutobus });
    } catch (err) {
        console.error('Greška prilikom ažuriranja autobusa: ', err);
        res.status(500).json({ message: 'Greška prilikom ažuriranja autobusa', error: err.message });
    }
};

exports.deleteAutobus= async (req, res) => {
    try {
        const { id } = req.params;
        const autobus = await Autobus.findByPk(id);
        if (!autobus) {
            return res.status(404).json({ message: 'Autobus sa ID-jem ' + id + ' ne postoji' });
        }
        await autobus.destroy();
        res.json({ message: 'Autobus uspješno obrisan' });
    } catch (err) {
        res.status(500).json({ message: 'Greška prilikom brisanja autobusa', error: err.message });
    }
};

exports.getAutobusById = async (req, res) => {
    try {
        const { id } = req.params;
        const autobus = await Autobus.findByPk(id);
        if (!autobus) {
            return res.status(404).json({ message: 'Autobus sa ID-jem ' + id + ' ne postoji' });
        }
        res.json(autobus);
    } catch (err) {
        res.status(500).json({ message: 'Greška prilikom dohvatanja autobusa', error: err.message });
    }
};
