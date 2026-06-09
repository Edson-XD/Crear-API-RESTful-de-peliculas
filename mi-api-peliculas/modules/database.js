const { Sequelize, DataTypes } = require('sequelize');

// Configurar SQLite
const sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: './database.sqlite', // El archivo se creará automáticamente
    logging: false
});

// Definir el modelo "Pelicula"
const Pelicula = sequelize.define('Pelicula', {
    titulo: {
        type: DataTypes.STRING,
        allowNull: false
    },
    director: {
        type: DataTypes.STRING,
        allowNull: false
    },
    anio: {
        type: DataTypes.INTEGER,
        allowNull: false
    }
});

module.exports = { sequelize, Pelicula };