import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './login.css';

export default function Login({ setUser }) {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const response = await axios.post('http://localhost:3001/api/login', {
        email,
        senha,
      });

      console.log('Resposta da API:', response.data); // debug

      if (response.data && response.data.user) {
        const { user, token } = response.data;

        // Salvar token no localStorage
        localStorage.setItem('token', token);
        localStorage.setItem('user', JSON.stringify(user));

        // Atualizar o estado do usuário no App.js
        setUser(user);

        alert('Login realizado com sucesso!');
        navigate('/home');
      } else {
        alert('Erro ao fazer login. Dados inválidos.');
      }
    } catch (error) {
      console.error('Erro no login:', error);
      if (error.response && error.response.data && error.response.data.error) {
        alert(error.response.data.error);
      } else {
        alert('Email ou senha incorretos!');
      }
    }
  };

  return (
    <div id='formLogin'>
      <h2>Login</h2>
      <input
        type="email"
        placeholder="Digite seu email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <br />
      <input
        type="password"
        placeholder="Digite sua senha"
        value={senha}
        onChange={(e) => setSenha(e.target.value)}
      />
      <br />
      <button onClick={handleLogin}>Entrar</button>
    </div>
  );
}
