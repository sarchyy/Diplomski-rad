const { DataTypes } = require('sequelize');
const sequelize = require('../baza/baza');

const Tura = sequelize.define('Tura', {
    turaId: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    naziv: {
        type: DataTypes.STRING,
        allowNull: false
    },
    destinacija: {
        type: DataTypes.STRING,
        allowNull: false
    },
    datum: {
        type: DataTypes.DATE,
    },

    cijena: {
        type: DataTypes.DECIMAL,
        allowNull: false
    },
    opis: {
        type: DataTypes.TEXT,
        allowNull: true
    },


    slika: {
        type: DataTypes.STRING,
        allowNull: false
    }
}, {
    tableName: 'ture',
    timestamps: false
});

module.exports = Tura;
