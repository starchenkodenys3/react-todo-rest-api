import { useState, useEffect } from 'react';

const THEME_STORAGE_KEY = 'todo-theme';

export const useTheme = () => { 
    // Инициализируем состояние темы (читаем из localStorage или берем системную)
    const [theme, setTheme] = useState(() => {
        const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
        if (savedTheme) return savedTheme;
        return window.matchMedia('(prefers-color-scheme: dark)').matches
            ? 'dark'
            : 'light';
    });

    // Синхронизируем тему с HTML-тегом и localStorage
    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem(THEME_STORAGE_KEY, theme);
    }, [theme]);

    // переключение темы
    const toggleTheme = () => {
        setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
    };

    return { theme, toggleTheme };
}