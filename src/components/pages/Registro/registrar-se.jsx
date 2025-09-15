
import axios from "axios";
// Importa React e o hook useState para gerenciar estados locais do componente
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './registrar-se.css';

export default function Register() {
    // Estados para armazenar os dados do formulário de cadastro
    const [nome, setNome] = useState('');
    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');
    const [endereco, setEndereco] = useState('');
    const [tel, setTel] = useState('');
    const navigate = useNavigate();
    // O papel do usuário é fixo como 'comum'
    const [role,] = useState('usuario');
    
    // Estados para Autocompletar
    
 
    // Função chamada ao clicar no botão de registrar
    const handleRegister = async () => {
        try {
            // Faz uma requisição POST para a API de registro, enviando os dados do usuário
            await axios.post('http://localhost:3001/api/register', { nome, email, senha, role, endereco, tel });

            alert('Cadastro realizado com sucesso!');
            // Aqui poderia redirecionar para o login, se desejado
            navigate('/home');
        } catch (error) {
            alert('Erro ao cadastrar');
            console.error(error);
        }
    };

    // Renderiza o formulário de cadastro
    return (
        <div className="formCadastro">
            <h2>Cadastro</h2>
            <label>Nome:</label>
            <input
                placeholder="Digite seu nome"
                value={nome}
                onChange={(e) => setNome(e.target.value)}
            />
            <br />
            <label>Email:</label>
            <input
                placeholder="Digite seu Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />
            <br />
            <label>Senha:</label>
            <input
                placeholder="Digite uma senha"
                type="password"
                value={senha}
                onChange={(e) => setSenha(e.target.value)}
            />
            <br />
            <label>Endereço:</label>
            <input
                placeholder="Digete seu endereço"
                type="endereco"
                value={endereco}
                onChange={(e) => setEndereco(e.target.value)}
            />
            <br/>
            <label>Telefone:</label>
            <input
                placeholder="Digete seu telefone"
                type="tel"
                value={tel}
                onChange={(e) => setTel(e.target.value)}
            />
            <br/>
            <button onClick={handleRegister}>Registrar-se</button>
        </div>
    );
}
