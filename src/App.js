//import logo from './logo.svg';
import './App.css';
import Menu from './components/menu/navmenu';
import Home from "./components/pages/Home/home";
import PagPedidos from './components/pages/Pedidos/pedidos';
import Reservas from './components/pages/Reserva/reserva';
import Login from './components/pages/Login/login';
import Register from './components/pages/Registro/registrar-se';

import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from './components/ThemeToggle/ThemeContext';
import { useState } from 'react';
import PedidosFeitos from './components/pages/PedidosFeitos/PedidosFeitos';

function App() {
  const [user, setUser] = useState(null); //Armazena os dados do login

  return (
    <ThemeProvider>
      <BrowserRouter>
        <Menu user={user} setUser={setUser} />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Home />} />
          <Route path="/PagPedidos" element={<PagPedidos />} />
          <Route path="/reserva" element={<Reservas />} />
          <Route path="/login" element={<Login setUser={setUser} />} />
          <Route path="/Registrar-se" element={<Register />} />
          <Route path="/PedidosFeitos" element={<PedidosFeitos/>} />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
