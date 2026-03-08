// importar o mongoose
const mongoose = require('mongoose');

// cria-se o schema do usuario (ficha)

const usuarioSchema = new mongoose.Schema({
    // nome
    nome: {
        type: String, // Tipo 
        required: true // obrigatório? sim

    },

    // email
    email: {
        type: String,
        required: true,
        unique: true // um email pra cada

    },

    //perfis (é uma lista/array)
    perfis: [{
        nome: String, // nome de cada perfil
        tipo: { // <- infantil ou adulto?
            type: String,
            enum: ['infantil', 'adulto'] // só esses dois são válidos

        }
    }],

    // data de criação
    criadoEm: {
        type: Date,
        default: Date.now // Se a data não for escolhida, usa a data atual

    }
});

const Usuario = mongoose.model('Usuario', usuarioSchema);

module.exports = Usuario;
