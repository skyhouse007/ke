import React from 'react';
import styles from '../styles/Navigation.module.css';

const Navigation = () => {
    const handleLogoError = (e) => {
        e.target.onerror = null;
        e.target.src = '/images/placeholder.svg';
    };

    return (
        <nav className={styles.nav}>
            <div className={styles.navContainer}>
                <a href="/" className={styles.logo}>
                    <img src="/LOGO%20KE.jpg" alt="Khandelwal Estate" className={styles.logoImg} onError={handleLogoError} />
                    <span>Khandelwal Estate</span>
                </a>
                <div className={styles.navCenter}>
                    <ul className={styles.navList}>
                        <li><a href="/" className={styles.navLink}>Home</a></li>
                        <li><a href="/projects" className={styles.navLink}>Projects</a></li>
                        <li><a href="/about" className={styles.navLink}>About</a></li>
                        <li><a href="/contact" className={styles.navLink}>Contact</a></li>
                    </ul>
                </div>
                <a href="/contact" className={styles.consultButton}>
                    Consult us <span>→</span>
                </a>
            </div>
        </nav>
    );
};

export default Navigation;
