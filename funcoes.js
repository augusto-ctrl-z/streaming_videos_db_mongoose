const Usuario = require('./models/Usuario')
const Video = require('./models/Video')
const Historico = require('./models/Historico')

//FUNÇÕES

async function limparDB(){
    console.log("Limpando todos os dados...")
    await Usuario.deleteMany();
    await Video.deleteMany();
    await Historico.deleteMany({});
    console.log("Dados removidos!")
}

async function listarUsuarios(){
    return await Usuario.find();
}

async function criarUsuario(dados){
    const usuario = new Usuario({
            nome: dados.nome,
            email: dados.email,
            perfis: dados.perfis
        });

        const salvamento = await usuario.save();
        return salvamento;
}

async function listarVideos(){
    return await Video.find();
}

async function criarVideo(dados){
    const video = new Video({
        titulo: dados.titulo,
        categoria: dados.categoria,
        duracao: dados.duracao
    });

        const salvamento = await video.save();
        return salvamento;
}

async function rankearVideos(){
    const videos = await Video.find()
        .sort({ views: -1 })
        .limit(10);

    return videos;
}

async function videoPorCategoria(){
    return await Video.find({categoria});
}

async function registrarVisualizacao(dados){
    // dados precisa conter usuarioID, videoID, progress e nota é opcional

    // buscar o vídeo em si
    const video = await Video.findById(dados.videoID);

    if (!video) {
        throw new Error("Vídeo não encontrado.");
    }

    // criar histórico
    const historico = new Historico({
        usuarioID: dados.usuarioID,
        videoID: dados.videoID,
        progress: dados.progress,
        nota: dados.nota
    });

    await historico.save();

    await Video.findByIdAndUpdate(
        dados.videoID,
        { $inc: { views: 1 } } // Incrementar as views a cada vez
    )

    // O vídeo atual
    const videoAtualizado = await Video.findById(dados.videoID);

    // caso a nota seja lançada, recalcular média
    if (dados.nota){
        const totalViews = videoAtualizado.views;
        const somaNotas = (videoAtualizado.notaMedia * (totalViews - 1)) + dados.nota;
        videoAtualizado.notaMedia = somaNotas / totalViews;
    }

    await videoAtualizado.save();

    return {
        mensagem: "Visualização registrada!",
        historicoID: historico._id,
        views: videoAtualizado.views,
        notaMedia: videoAtualizado.notaMedia
    }
}

async function buscarHistorico(usuarioID){
    // Busca o histórico do usuário desejado através do ID
    return await Historico.find({ usuarioID: usuarioID })
    .populate('usuarioID')
    .populate('videoID');
}

async function estatisticasPorCategoria(){
    try {
        const estatisticas = await Video.aggregate([
            // Agrupar por categoria
            {
                $group: {
                    _id: "$categoria", // Por categoria
                    totalVideos: { $sum: 1 }, // Conta quantos vídeos
                    totalViews: { $sum: "%views" }, // Soma todas as visualizações
                    duracaoMedia: { $avg: "$duracao" },
                    mediaNota: { $avg: "$notaMedia" }, 
                    duracaoMin: { $min: "$duracao" }, //Minima
                    duracaoMax: { $max: "$duracao" } //Maxima
                }
            },

            // Ordenar por categoria com mais visualizações
            {
            $sort: { totalViews: -1 }
            },

            {
                // Renomear o campo id por categoria e arredondar as notas
                $project: {
                    categoria: "$_id",
                    totalVideos: 1,
                    totalViews: 1,
                    mediaDuracao: { $round: ["$mediaDuracao", 0] }, // O zero deia "redondo"
                    mediaNota: { $round: ["$mediaNota", 1 ] }, // Deixa apenas uma casa decimal, ou seja, uma casa após a "vírgula"
                    minDuracao: 1,
                    maDuracao: 1,
                    _id: 0 // Remove o campo
                }
            }
            
        ]);

        return estatisticas;
    } catch (erro) {
        console.error("Erro ao calcular estatísticas:", erro);
        throw erro;
    }
}

module.exports = {
    criarUsuario,
    listarUsuarios,
    criarVideo,
    listarVideos,
    rankearVideos,
    limparDB,
    videoPorCategoria,
    registrarVisualizacao,
    buscarHistorico,
    estatisticasPorCategoria

}
