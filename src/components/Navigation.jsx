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
                <ul className={styles.navList}>
                    <li><a href="/" className={styles.navLink}>Home</a></li>
                    <li><a href="/projects" className={styles.navLink}>Projects</a></li>
                    <li><a href="/about" className={styles.navLink}>About</a></li>
                    <li><a href="/contact" className={styles.navLink}>Contact</a></li>
                </ul>
            </div>
        </nav>
    );
};

export default Navigation;