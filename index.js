const express = require('express');
const { sequelize } = require('./mi-api-peliculas/modules/database');
const peliculasRoutes = require('./mi-api-peliculas/routes/peliculas.routes');

const logger = require('./mi-api-peliculas/middlewares/logger');
const validarApiKey = require('.//mi-api-peliculas/middlewares/validarApiKey');

const app = express();
const PORT = 3000;

app.use(express.json()); 


app.use(logger); 
app.use('/peliculas', validarApiKey); 

app.use('/peliculas', peliculasRoutes);

sequelize.sync({ force: false }) // force: true borra y recrea las tablas (útil para desarrollo)
    .then(() => {
        console.log('Base de datos SQLite sincronizada.');
        app.listen(PORT, () => {
            console.log(`Servidor corriendo en http://localhost:${PORT}`);
        });
    })
    .catch(error => {
        console.error('Error al conectar con la base de datos:', error);
    });