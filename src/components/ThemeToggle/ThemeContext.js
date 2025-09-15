import React, { createContext, useState, useEffect, useContext } from 'react';

const ThemeContext = createContext();

export function ThemeProvider({ children }){
    const [isDarkMode, setIsDarkMode] = useState(() =>{
        const savedTheme = localStorage.getItem('theme');
        return savedTheme === 'dark';
    });

    const toggleTheme = () => {
        setIsDarkMode(prevMode => !prevMode);
    };

    useEffect(() =>{
        if (isDarkMode){
            document.body.classList.add('dark-mode');
            localStorage.setItem('theme', 'light');
        } else{
            document.body.classList.remove('dark-mode');
            localStorage.setItem('theme', 'light');
        }
    }, [isDarkMode]);

    return(
        <ThemeContext.Provider value={{ isDarkMode, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    );
}
export const useTheme = () =>{
    return useContext(ThemeContext);
};