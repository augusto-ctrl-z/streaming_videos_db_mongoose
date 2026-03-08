const express = require('express');
const router = express.Router();

//IMPORTAR MODELOS
const Usuario = require('../models/Usuario');
const Video = require('../models/Video');
const Historico = require('../models/Historico');

const funcoes = require('../funcoes');

// LIMPAR TODOS OS DADOS
router.delete('/limpar', async (req, res) => {
    try {
        await funcoes.limparDB(); // Apaga tudo
        res.json({ mensagem: "Dados removidos com sucesso!"});
    } catch (erro){
        res.status(500).json({ erro: erro.message})
    }
})

// ========== ROTAS USUÁRIO ==========

//CRIAR
router.post('/usuarios', async (req, res) => {
    try {
        const usuario = await funcoes.criarUsuario(req.body);
        res.status(201).json(usuario);
    } catch (erro) {
        res.status(400).json({ erro: erro.message });
    }
});

//LISTAR
router.get('/usuarios', async (req, res) => {
    const usuarios = await funcoes.listarUsuarios(); // Busca no banco
    res.json(usuarios); // Retorna
});


// ========== ROTAS VÍDEO ==========

//CRIAR
router.post('/videos', async (req, res) => {
    try {
        const video = await funcoes.criarVideo(req.body);
        res.status(201).json(video);
    } catch (erro) {
        res.status(400).json({ erro: erro.message });
    }
});

//LISTAR
router.get('/videos', async (req, res) => {
    const videos = await funcoes.listarVideos(); // Busca
    res.json(videos); // Retorna
});

//RANKEAR
router.get('/videos/top10', async (req, res) => {
    try {
        const videos = await funcoes.rankearVideos(); 
        res.json(videos);
    } catch (error){
        res.status(500).json({ erro: error.message })
    }
});

//POR CATEGORIA
router.get('/videos/categoria/:categoria', async (req, res) => {
    try {
        const videos = await funcoes.videoPorCategoria();
        res.json(videos);
    } catch (error){
        res.status(500).json({ erro: error.message })
    }
});

// ========== ROTAS HISTÓRICO ==========

//CRIAR
router.post('/visualizacoes', async (req, res) => {
    try{
        const visualizacao = await funcoes.registrarVisualizacao(req.body);
        res.status(201).json(visualizacao);
    } catch (error){
        res.status(400).json({ erro: error.message });
    }
});

//LISTAR
router.get('/historico/:usuarioID', async (req, res) => {
    try{
        const historico = await funcoes.buscarHistorico(req.params.usuarioID);
        res.json(historico);
    } catch (erro){
        res.status(500).json({ erro: erro.message });
    }
});

// =========== ESTATISTICAS - CATEGORIAS

router.get('/estatisticas/categorias', (_, res) => {
    try{
        funcoes.estatisticasPorCategoria();
        res.json(estatisticas);
    }catch (error){
        res.status(500).json({ erro: error.message});
    }
});


module.exports = router;