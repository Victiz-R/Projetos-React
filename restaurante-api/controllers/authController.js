// restaurante-api/controllers/authController.js

import db from '../db.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

const login = async (req, res) => {
    const { email, senha } = req.body;
    const hash = await bcrypt.hash("1234", 10);
    console.log(hash);

    console.log("-----------------------------------------");
    console.log("Backend Recebeu Requisição de Login:");
    console.log("Email do Frontend (recebido):", email);
    console.log("Senha Pura do Frontend (recebida):", senha);
    console.log("-----------------------------------------");

    try {
        const [results] = await db.query('SELECT * FROM usuarios WHERE email = ?', [email]);

        if (results.length === 0) {
            console.log("USUÁRIO NÃO ENCONTRADO NO BANCO DE DADOS para email:", email);
            return res.status(401).json({ error: 'Email ou senha incorretos' });
        }

        const user = results[0];
        console.log("USUÁRIO ENCONTRADO NO BD. Email:", user.email);
        console.log("HASH DA SENHA DO BD (user.senha):", user.senha);
        console.log("-----------------------------------------");

        const match = await bcrypt.compare(senha, user.senha);

        if (!match) {
            console.log("BCRYPT.COMPARE FALHOU: Senha digitada NÃO corresponde ao hash no BD.");
            return res.status(401).json({ error: 'Senha incorreta' });
        }

        console.log("BCRYPT.COMPARE SUCESSO: Senha correta!");

        const token = jwt.sign(
            { id: user.id, role: user.role },
            process.env.JWT_SECRET || 'secretoMuitoSecreto',
            { expiresIn: '2h' }
        );

        console.log("Login bem-sucedido para usuário:", user.email);
        res.json({
            token,
            user: {
                id: user.id,
                email: user.email,
                nome: user.nome,
                role: user.role
            }
        });
    } catch (error) {
        console.error('Erro no SELECT do MySQL:', error);
        return res.status(500).json({ error: 'Erro interno do servidor.' });
    }
};

export default { login };