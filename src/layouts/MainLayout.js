import { NavLink, Outlet } from 'react-router-dom';
import { useTheme } from '../hooks/useTheme';
import Button from '../components/Button/Button';
import styles from './MainLayout.module.scss';

const MainLayout = () => { 
    const { theme, toggleTheme } = useTheme();  // тема
    // функция для подсветки активной ссылки меню
    const getLinkClass = ({ isActive }) => { 
        return isActive ?`${styles.link} ${styles.activeLink}`: styles.link;
    }

    return (
        <div className={styles.wrapper}>
            <header className={styles.navbar}>
                <nav className={styles.navLinks}>
                    <NavLink to='/' className={getLinkClass} end>Home</NavLink>
                    <NavLink to='/tasks' className={getLinkClass}>Tasks</NavLink>
                    <NavLink to='/about' className={getLinkClass} end>About</NavLink>
                </nav>
                <Button
                    className={styles.themeButton}
                    type="button"
                    text={theme === 'light' ? '🌙 Dark' : '☀️ Light'}
                    onClick={toggleTheme}
                />
            </header>

            {/* сюда React router подставит текущуюстраницу  */}
            <main className={styles.mainContent}>
                <Outlet />
            </main>
        </div>
    );
}

export default MainLayout;