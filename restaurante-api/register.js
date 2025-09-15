import express from 'express';
import bcrypt from 'bcrypt';
import db from './db.js';
import { authMiddleware } from './middlewares/authMiddleware.js';

const router = express.Router();

router.post('/register', async (req, res) => {
    const { nome, email, senha, endereco, tel } = req.body;

    try {
        const saltRounds = 10;
        const hash = await bcrypt.hash(senha, saltRounds);

       // Força a role padrão do servidor e ignora qualquer role enviada pelo cliente
        const rolePadrao = 'usuario';

        await db.query(
            'INSERT INTO usuarios (nome, email, senha, role, endereco, tel) VALUES (?, ?, ?, ?, ?, ?)',
            [nome, email, hash, rolePadrao, endereco, tel]
        );
        res.status(201).json({ mensagem: 'Usuário registrado com sucesso' });
    } catch (error) {
        console.error('Erro ao registrar usuário', error);
        res.status(500).json({ erro: 'Erro ao registrar usuário' });
    }
});

// Rota para buscar dados do usuário logado (autocompletar)
router.get('/usuarios/buscar', authMiddleware, async (req, res) => {
    const { nome } = req.query;
    const userId = req.user.id; // ID do usuário logado
    
    if (!nome || nome.length < 2) {
        return res.status(400).json({ erro: 'Nome deve ter pelo menos 2 caracteres' });
    }

    try {
        // Busca apenas os dados do usuário logado
        const [usuarios] = await db.query(
            'SELECT nome, endereco, tel FROM usuarios WHERE id = ? AND nome LIKE ?',
            [userId, `%${nome}%`]
        );
        
        res.json(usuarios);
    } catch (error) {
        console.error('Erro ao buscar dados do usuário', error);
        res.status(500).json({ erro: 'Erro ao buscar dados do usuário' });
    }
});

// Rota para buscar dados completos do usuário logado
router.get('/usuarios/dados', authMiddleware, async (req, res) => {
    const userId = req.user.id; // ID do usuário logado

    try {
        // Busca os dados completos do usuário logado
        const [usuarios] = await db.query(
            'SELECT nome, endereco, tel FROM usuarios WHERE id = ?',
            [userId]
        );
        
        if (usuarios.length === 0) {
            return res.status(404).json({ erro: 'Usuário não encontrado' });
        }
        
        res.json(usuarios[0]);
    } catch (error) {
        console.error('Erro ao buscar dados do usuário', error);
        res.status(500).json({ erro: 'Erro ao buscar dados do usuário' });
    }
});

export default router;