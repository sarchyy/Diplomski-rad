const { DataTypes } = require('sequelize');
const sequelize = require('../baza/baza');

const Rezervacija = sequelize.define('Rezervacija', {
    rezervacijaId: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    korisnikId: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    turaId: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    datumRezervacije: {
        type: DataTypes.DATE,
        allowNull: false
    }
}, {
    tableName: 'rezervcije',
    timestamps: false
});

module.exports = Rezervacija;
