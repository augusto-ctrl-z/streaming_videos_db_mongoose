const express = require('express');
const mongoose = require('mongoose');
const rotas = require('./routes/rotas'); // As portas
require('dotenv').config();

const app = express(); // "Construindo a casa"

//Conectar ao MongoDB
mongoose.connect(process.env.MONGODB_URI)
    .then(() => {
        console.log('Conectado ao MongoDB!');

        app.listen(3000, () => {
            console.log('Ligado à porta 3000.');
            console.log('Utilize: http//localhost:3000/api/usuarios');
        });
    })
    .catch(err => {
        console.log("Erro ao se conectar...", err);
        
    })
    

app.use(express.json());

// "Instalar o portão"
app.use('/api', rotas);
