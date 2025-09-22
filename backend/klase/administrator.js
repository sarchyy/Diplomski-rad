const { DataTypes } = require('sequelize');
const sequelize = require('../baza/baza');

const Administrator = sequelize.define('Administrator',{
    administratorId: {
        type:DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    ime: {
        type: DataTypes.STRING,
        allowNull: false
    },
    prezime:{
        type: DataTypes.STRING,
        allowNull: false
    },
    email:{
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
    },
    lozinka:{
        type: DataTypes.STRING,
        allowNull: false

    }
},{
    tableName: 'administratori',
    timestamps: false,
});
module.exports = Administrator;