const express = require('express');
const cors = require('cors');
const sequelize = require('./baza/baza');

const Tura = require('./klase/tura');
const Administrator = require('./klase/administrator');
const Autobus = require('./klase/autobus');
const Korisnik = require('./klase/korisnik');
const Rezervacija = require('./klase/rezervacija');

Rezervacija.belongsTo(Tura,      { foreignKey: 'turaId',      onDelete: 'CASCADE' });
Rezervacija.belongsTo(Korisnik,  { foreignKey: 'korisnikId',  onDelete: 'CASCADE' });
Tura.hasMany(Rezervacija,        { foreignKey: 'turaId',      onDelete: 'CASCADE' });
Korisnik.hasMany(Rezervacija,    { foreignKey: 'korisnikId',  onDelete: 'CASCADE' });


const turaRuta          = require('./rute/turaRuta');
const administratorRuta = require('./rute/administratorRuta');
const autobusRuta       = require('./rute/autobusRuta');
const korisnikRuta      = require('./rute/korisnikRuta');
const rezervacijaRuta   = require('./rute/rezervacijaRuta');

const app = express();

app.use(cors({
    origin: 'http://localhost:3001',
    methods: ['GET','POST','PUT','DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());

app.get('/health', (req, res) => res.json({ ok: true }));

app.use('/ture',         turaRuta);
app.use('/administrator',administratorRuta);
app.use('/autobus',      autobusRuta);
app.use('/korisnik',     korisnikRuta);
app.use('/rezervacije',  rezervacijaRuta);

(async () => {
    try {
        await sequelize.authenticate();
        await sequelize.sync({ force: false });
        const PORT = process.env.PORT || 3000;
        app.listen(PORT, () => console.log(`Server je pokrenut na portu ${PORT}`));
    } catch (err) {
        console.error('Greška pri pokretanju:', err);
        process.exit(1);
    }
})();
