import { styled } from "styled-components";
import { NavLink, Outlet } from 'react-router-dom';
import styles from './MainLayout.module.scss';

const MainLayout = () => { 
    return (
        <div className={styles.wrapper}>
            
            {/* сюда React router подставит текущуюстраницу  */}
            <main>
                <Outlet />
            </main>
        </div>
    );
}

export default MainLayout;