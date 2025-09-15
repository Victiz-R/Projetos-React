import { useState } from 'react';
import { Link, useNavigate } from "react-router-dom";

import '../menu/navmenu.css';
import ThemeToggle from '../ThemeToggle/ThemeToggle';

export function Menu ({ user, setUser }){
          //uma constante parar o seletor começar falso ou seja no mode light
        const [isDarkMode, setIsDarkMode] = useState(false);
    
        const toggleTheme = () => {
          setIsDarkMode(!isDarkMode);
          document.body.className = !isDarkMode ? 'dark-mode' : '';
        };

        const navigate = useNavigate();

        const handleLogout = () => {
            //Remove dados do local Storage
            localStorage.removeItem('token');
            localStorage.removeItem('user');

            //Limpa o estado do usuário
            setUser(null);

            //Redireciona para  a página de login
            navigate('/home');
        };

    return(
        <div className='Menu'>
        <nav className='menus'>
              <Link to="/home" className='mHome'>HOME</Link>
        
              <Link to="/PagPedidos" className='mPedidos'>Pedidos</Link>
        
              <Link to="/Reserva" className='mReserva'>Reserva</Link>
        
             <Link to="/Login" className='mLogin'>Login</Link>

             <Link to="/registrar-se">REGISTRA-SE</Link>
        
            {user?.role === 'admin' &&<Link to="/PedidosFeitos">Pedidos Feitos</Link>}
        
        
        {user && (<button id='logout' onClick={handleLogout}>Logout</button>)}
        
        </nav>
        <ThemeToggle isDarkMode={isDarkMode} toggleTheme={toggleTheme} />
        </div>
    );
};
export default Menu;