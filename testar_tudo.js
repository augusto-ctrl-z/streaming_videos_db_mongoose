require('dotenv').config();
const mongoose = require('mongoose');

//Importar modelos

const Usuario = require('./models/Usuario');
const Video = require('./models/Video');
const Historico = require('./models/Historico');

async function testar_tudo(){
    try{
        // Conectar-se
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('CONECTADO AO MONGODB!');

        // Limpar dados
        console.log('Limpando dados antigos...');
        await Usuario.deleteMany();
        await Video.deleteMany();
        await Historico.deleteMany({});
        console.log('Dados removidos!')
    } catch (erro) {
        res.status(500).json({erro: erro.message });
    }

testar_tudo()};