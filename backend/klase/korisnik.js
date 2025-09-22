const { DataTypes } = require("sequelize");
const sequelize = require("../baza/baza");
const bcrypt = require("bcrypt");

const Korisnik = sequelize.define("Korisnik", {
    korisnikId: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true },
    ime:       {
        type: DataTypes.STRING,
        allowNull: false },
    prezime:   {
        type: DataTypes.STRING,
        allowNull: false },
    email:     {
        type: DataTypes.STRING,
        allowNull: false, unique: true,
        validate: { isEmail: true } },
    lozinka:   {
        type: DataTypes.STRING,
        allowNull: false },
    uloga:     {
        type: DataTypes.STRING,
        allowNull: false,
        defaultValue: "korisnik" }
}, {
    tableName: "korisnici",
    timestamps: false,
    hooks: {
        async beforeCreate(k) {
            const salt = await bcrypt.genSalt(10);
            k.lozinka = await bcrypt.hash(k.lozinka, salt);
        },
        async beforeUpdate(k) {
            if (k.changed("lozinka")) {
                const salt = await bcrypt.genSalt(10);
                k.lozinka = await bcrypt.hash(k.lozinka, salt);
            }
        }
    }
});

Korisnik.prototype.proveriLozinku = async function (unesena) {
    return bcrypt.compare(unesena, this.lozinka);
};

module.exports = Korisnik;
