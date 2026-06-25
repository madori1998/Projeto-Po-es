import express from 'express';
import path from 'path'; 
import upload from '../config/multer.js';

import { 
    listarTodasPocoes, 
    cadastrarPocao, 
    editarUmaPocao, 
    excluirUmaPocao, 
    buscarUmaPocaoNome,
    buscarPocoes 
} from '../controllers/pocao.controller.js'; 

const router = express.Router();

// --- ROTAS DE TELA (FRONT-END) ---
// Sempre que o cliente acessar http://localhost:3000/ vai cair na página do comprador
router.get('/', (req, res) => {
    res.sendFile(path.resolve('public', 'tela-cliente.html')); 
});
router.get('/gerencia', (req, res) => {
    res.sendFile(path.resolve('public', 'tela-gerencia.html')); 
});

router.get('/cadastro', (req, res) => {
    res.sendFile(path.resolve('public', 'tela-gerencia.html')); 
});

router.get('/editar', (req, res) => {
    res.sendFile(path.resolve('public', 'tela-gerencia.html')); 
});

router.get('/exclusao', (req, res) => {
    res.sendFile(path.resolve('public', 'tela-gerencia.html')); 
});

router.get('/estoque', (req, res) => {
    res.sendFile(path.resolve('public', 'tela-gerencia.html')); 
});



// --- ROTAS DE DADOS (BACK-END / API) ---

router.get('/pocoes', listarTodasPocoes); 

router.post('/cadastrar', upload.single('imagem'), cadastrarPocao); 

router.put('/editar/:id', upload.single('imagem'), editarUmaPocao); 
router.delete('/pocoes/:id', excluirUmaPocao);
router.get('/pocoes/busca', buscarUmaPocaoNome);
router.get('/pocoes/busca_parcial', buscarPocoes)

export default router;