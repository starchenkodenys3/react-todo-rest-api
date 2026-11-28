import styles from './PageCard.module.scss';

const AboutPage = () => { 
    return (
        <div className={styles.card}>
            <h2 className={styles.title}> About This App</h2>
            <p className={ styles.subtitle}>
             A modular task management application built with React, React Router, Axios, and SCSS Modules.
            </p>
            <ul className={styles.featureList}>
                <li>Full CRUD operations with REST API</li>
                <li>Debounced search & multi-criteria sorting</li>
                <li>Light & Dark theme persistence</li>
            </ul>
            <p className={ styles.subtitle}>
             <br />Author: Denys Starchenko
            </p>
        </div>
  );
};

export default AboutPage;