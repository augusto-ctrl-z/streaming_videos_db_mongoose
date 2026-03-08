const mongoose = require('mongoose');

const historicoSchema = new mongoose.Schema({
    // Id do usuário que assistiu
    usuarioID: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Usuario', //Referência ao user model
        required: true // Obrigatório
    },

    videoID: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Video', //Referência ao video model
        required: true
    },

    // Data em que foi visto
    vistoEm: {
        type: Date,
        default: Date.now // Se não tiver uma, usa o momento atual
    },

    //Progresso em '%'
    progress: {
        type: Number, 
        required: true,
        min: 0,
        max: 100
    },

    nota: {
        type: Number,
        min: 1,
        max: 5
        // Não tem required porque o usuário pode não avaliar o vídeo
    }
});

// Criar índices
historicoSchema.index({ usuarioID: 1, vistoEm: -1}); //Busca por usuário + data
historicoSchema.index({ videoID: 1});

const Historico = mongoose.model('Historico', historicoSchema);
module.exports = Historico;