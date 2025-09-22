const Administrator = require('../klase/administrator');


exports.getAllAdministratori = async (req, res) => {
    try {
        const administratori = await Administrator.findAll();
        res.json(administratori);
    } catch (err) {
        res.status(500).json({
            message: 'Greška prilikom dohvatanja administratora',
            error: err.message
        });
    }
};

exports.addAdministrator= async (req, res) => {
    try {
        const { ime, prezime, email, lozinka } = req.body;

        if (!ime || !prezime || !email || !lozinka) {
            return res.status(400).json({ message: 'Sva polja moraju biti popunjena' });
        }

        console.log('Podaci za dodavanje administratora', req.body);


        const noviAdministrator = await Administrator.create({ ime, prezime, email, lozinka });

        res.status(201).json({ message: 'Administrator uspješno kreiran', korisnik: noviAdministrator });
    } catch (err) {
        console.error('Greška prilikom kreiranja administratora:', err);
        res.status(500).json({
            message: 'Greška prilikom kreiranja administratora',
            error: err.message
        });
    }
};
exports.deleteAdministrator = async (req, res) => {
    try{
        const { id } = req.params;
        if (isNaN(id)) {
            return res.status(400).json({ message: 'ID administratora nije validan broj' });
        }
        const administrator = await Administrator.findByPk(id);
        if (!administrator) {
            return res.status(404).json({ message: `Korisnik sa ID-jem ${id} ne postoji` });
        }
        await administrator.destroy();
        res.status(204).send();
    } catch (err){
        res.status(500).json({message:'Greška prilikom brisanja administratora', error: err.message});
    }
};


exports.updateAdministrator=async (req, res) => {
    try {
        const { ime, prezime, email, lozinka } = req.body;
        const { id } = req.params;
        if(isNaN(id)){
            return res.status(400).json({message:'ID administratora nije validan broj'});
        }
        if (!ime || !prezime || !email || !lozinka) {
            return res.status(400).json({ message: 'Sva polja moraju biti popunjena' });
        }
        const [updated]=await Administrator.update({ime,prezime,email,lozinka},
            {where:{id}, returning:true});
        if(!updated){
            return res.status(404).json({message:'Administrator sa ID-jem '+id+' ne postoji'});
        }
        const korisnik=await Administrator.findByPk(id);
        res.status(200).json({message: 'Administrator je uspješno ažuriran', korisnik});
    } catch (err){
        console.error('Greška prilikom ažuriranja administratora:', err);
        res.status(500).json({message:'Greška prilikom ažuriranja administratora', error: err.message});
    }
};

exports.getAdministratorById = async (req, res) => {
    try{
        const { id } = req.params;

        if (isNaN(id)) {
            return res.status(400).json({ message: 'ID administratora nije validan broj' });
        }

        const administrator = await Administrator.findByPk(id);
        if (!administrator) {
            return res.status(404).json({ message: `Administrator sa ID-jem ${id} ne postoji` });
        }

        res.json(administrator);
    } catch (err) {
        res.status(500).json({ message: 'Greška prilikom dohvatanja administratora', error: err.message });
    }
};

