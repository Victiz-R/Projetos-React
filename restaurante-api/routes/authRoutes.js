// Importa o Express para criar rotas
import express from 'express';
// Cria um roteador do Express
const router = express.Router();
// Importa o controlador de autenticação
const authController = require('../controllers/authController.js');

// Rota de login: chama a função login do controlador ao receber um POST em /login
router.post('/login', authController.login);

// Rota de registro: recebe dados do usuário e cadastra um novo usuário
router.post('/register', async (req, res) =>{
    // Extrai os dados do corpo da requisição
    const { nome, email, senha, role } = req.body;

    // Verifica se todos os campos obrigatórios foram preenchidos
    if (!nome || !email || !senha || !role){
        return res.status(400).json({ error: 'Todos os campos são obrigatórios'});
    }
    // Aqui deveria ser feita a verificação se o usuário já existe e salvar no banco de dados
    const novoUsuario = { nome, email, senha, role };

    // Apenas imprime no console (não salva no banco de dados de verdade)
    console.log("Novo usuário cadastrado:", novoUsuario);

    // Retorna mensagem de sucesso (mas não registra de fato no banco)
    return res.status(201).json({ message: 'Usuário registrado com sucesso'});
})

// Exporta o roteador para ser usado no servidor principal
export default router;