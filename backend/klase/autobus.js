const {DataTypes} = require('sequelize');
const sequelize = require('../baza/baza');

const Autobus = sequelize.define('Autobus',{
    autobusId: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    rezervacija: {
        type: DataTypes.STRING,
        foreignKey:true,

    },
    brojMjesta:{
        type: DataTypes.INTEGER,
        allowNull: false
    },
    vozac:{
        type: DataTypes.STRING,
        allowNull: false
    }
},{
    tableName: 'autobusi',
    timestamps: false,
});
module.exports = Autobus;