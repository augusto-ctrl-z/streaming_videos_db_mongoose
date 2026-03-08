const mongoose = require('mongoose');

const videoSchema = new mongoose.Schema({
    // Titulo, Categoria, Duração(min), Views, Avaliação, Data de publicação
    titulo: {type: String, required: true},
    categoria: {type: String, required: true},
    duracao: {type: Number, required: true, min: 1 }, // (no mínimo 1 minuto)
    views: {type: Number, default: 0 }, // vídeo começa com uma visualização
    notaMedia: {type: Number, default: 0, min: 0, max: 5},
    publicadoEm: {type: Date, default: Date.now },
});

const Video = mongoose.model('Video', videoSchema);
module.exports = Video;