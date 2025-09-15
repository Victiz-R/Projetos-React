
import './ThemeToggle.css';
import { useTheme } from '../ThemeToggle/ThemeContext';

import LightModeIcon from '@mui/icons-material/Brightness2';
import DarkModeIcon from '@mui/icons-material/Brightness5';


function ThemeToggle(){
    const { isDarkMode, toggleTheme } = useTheme();
return(
    <div className="toggle-switch" onClick={toggleTheme}>
        <div className='icons'>
            <LightModeIcon className='icon dark-icon' style={{ fontSize: '1.4rem' }} />
            <DarkModeIcon className='icon light-icon'style={{ fontSize: '1.4rem' }} />
            
        </div>
        <div className={`switch-thumb ${isDarkMode ? 'dark' : 'light'}`}>
        </div>
    </div>
);
};

export default ThemeToggle;