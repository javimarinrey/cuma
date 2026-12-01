
import { useEffect, useState } from 'react';

type Theme = 'light' | 'dark';

function ThemeToggle() {
    const [theme, setTheme] = useState<Theme>(() => {
        const savedTheme = localStorage.getItem('theme') as Theme | null;
        return savedTheme === 'dark' ? 'dark' : 'light';
    });

    useEffect(() => {
        document.documentElement.setAttribute('data-bs-theme', theme);
        localStorage.setItem('theme', theme);
    }, [theme]);

    const toggleTheme = () => {
        setTheme((current) => current === 'light' ? 'dark' : 'light');
    };

    return (
        <button
            type="button"
            className="btn btn-outline-secondary rounded-pill"
            onClick={toggleTheme}
            aria-label={`Cambiar a modo ${theme === 'light' ? 'oscuro' : 'claro'}`}
            title="Cambiar tema"
        >
            <i
                className={`bi ${theme === 'light' ? 'bi-moon-stars-fill' : 'bi-sun-fill'} me-2`}
            />
            {theme === 'light' ? 'Modo oscuro' : 'Modo claro'}
        </button>
    );
}

export default ThemeToggle;
