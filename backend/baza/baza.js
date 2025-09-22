const {Sequelize} = require('sequelize');

const sequelize = new Sequelize('baza', 'postgres', '0000', {
    host: 'localhost',
    dialect: 'postgres'
});

sequelize.authenticate().then(() => {
    console.log('Uspješno povezan na PostgreSQL bazu.');
})
    .catch((err)=>{
        console.error('Greška pri povezivanju na PostgreSQL bazu: ',err);
    });
module.exports = sequelize;
