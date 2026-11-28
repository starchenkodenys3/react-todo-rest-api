import { Link } from 'react-router-dom';
import styles from './PageCard.module.scss';

const HomePage = () => {
    return (
        <div className={styles.centered}>
            <h1 className={ styles.title}>Welcome to Task Manager! 📝</h1>
            <p className={ styles.subtitle}>Organize your daily workflow, track progress, and stay productive.</p>
            <Link to="/tasks" className={ styles.ctaButton}>Go to My Tasks →</Link>
        </div>
    );

};

export default HomePage;