import React from 'react';
import styles from '../styles/Home.module.css';

const Home = () => {
    return (
        <>
            <section className={styles.hero}>
                <div className={styles.heroContent}>
                    <h1 className={styles.heroTitle}>Welcome to Khandelwal Estate</h1>
                    <p className={styles.heroSubtitle}>Discover Luxury Living in the Heart of Bangalore</p>
                    <button className={styles.ctaButton}>Schedule a Site Visit</button>
                </div>
            </section>
            
            <section className={styles.features}>
                <div className="container">
                    <div className={styles.featuresGrid}>
                        <div className={styles.feature}>
                            <h3>Premium Location</h3>
                            <p>Prime location with excellent connectivity</p>
                        </div>
                        <div className={styles.feature}>
                            <h3>Luxury Amenities</h3>
                            <p>World-class facilities for modern living</p>
                        </div>
                        <div className={styles.feature}>
                            <h3>Smart Homes</h3>
                            <p>Advanced technology integration</p>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

export default Home;