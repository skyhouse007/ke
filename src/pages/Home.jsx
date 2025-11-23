import React, { useState } from 'react';
import styles from '../styles/Home.module.css';

const Home = () => {
    const [searchQuery, setSearchQuery] = useState('');

    const locations = [
        { name: 'Godrej Thanisandra', count: 550, region: 'North Bangalore', units: 'units' },
        { name: 'Godrej Hoskote', count: 400, region: 'East Bangalore', units: 'units' },
        { name: 'Godrej MSR City', count: 4000, region: 'Devanahalli', units: 'units' }
    ];

    const videos = [
        { type: 'short', id: 'dQw4w9WgXcQ', title: 'Godrej Properties Tour', duration: '0:45' },
        { type: 'long', id: 'jNQXAC9IVRw', title: 'Godrej MSR City Full Project Overview', duration: '12:30' },
        { type: 'short', id: '9bZkp7q19f0', title: 'Project Amenities', duration: '0:30' },
        { type: 'long', id: 'tYzMGcUty6s', title: 'Thanisandra Luxury Living', duration: '8:45' },
        { type: 'short', id: 'kffacxfA7g4', title: 'Virtual Site Visit', duration: '1:00' },
        { type: 'long', id: 'ZbJvzb6wvzQ', title: 'Hoskote Project Details', duration: '10:15' }
    ];

    const handleSearch = (e) => {
        e.preventDefault();
        console.log('Search for:', searchQuery);
    };

    return (
        <>
            <section className={styles.hero}>
                <div className={styles.heroContent}>
                    <h1 className={styles.heroTitle}>Godrej Properties in Bangalore</h1>
                    <p className={styles.heroSubtitle}>Exceptional residential developments across North and East Bangalore with world-class amenities and prime locations.</p>

                    <form className={styles.searchBar} onSubmit={handleSearch}>
                        <div className={styles.searchInputContainer}>
                            <svg className={styles.searchIcon} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <circle cx="11" cy="11" r="8"></circle>
                                <path d="m21 21-4.35-4.35"></path>
                            </svg>
                            <input
                                type="text"
                                placeholder="Search Bangalore Areas"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className={styles.searchInput}
                            />
                        </div>
                        <button type="submit" className={styles.searchButton}>Search</button>
                    </form>
                </div>
                <div className={styles.heroImage}></div>
            </section>

            <section className={styles.locations}>
                <div className="container">
                    <h2 className={styles.locationsTitle}>Our Projects</h2>
                    <div className={styles.locationsGrid}>
                        {locations.map((location, index) => (
                            <div key={index} className={styles.locationCard}>
                                <div className={styles.locationImage}></div>
                                <h3 className={styles.locationName}>{location.name}</h3>
                                <p className={styles.locationRegion}>{location.region}</p>
                                <p className={styles.locationCount}>{location.count} {location.units}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className={styles.videosSection}>
                <div className="container">
                    <h2 className={styles.videosTitle}>Explore Our Properties</h2>
                    <p className={styles.videosSubtitle}>Watch our project tours, amenities, and virtual site visits</p>

                    <div className={styles.videosGrid}>
                        {videos.map((video, index) => (
                            <a
                                key={index}
                                href={`https://www.youtube.com/watch?v=${video.id}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={`${styles.videoCard} ${styles[video.type]}`}
                            >
                                <div className={styles.videoThumbnail}>
                                    <img
                                        src={`https://img.youtube.com/vi/${video.id}/maxresdefault.jpg`}
                                        alt={video.title}
                                        className={styles.videoImage}
                                    />
                                    <div className={styles.videoOverlay}>
                                        <div className={styles.playButton}>▶</div>
                                        <span className={styles.duration}>{video.duration}</span>
                                    </div>
                                </div>
                                <div className={styles.videoInfo}>
                                    <h3 className={styles.videoTitle}>{video.title}</h3>
                                    <p className={styles.videoType}>{video.type === 'short' ? 'YouTube Short' : 'Full Video'}</p>
                                </div>
                            </a>
                        ))}
                    </div>

                    <div className={styles.youtubeChannelLink}>
                        <a
                            href="https://youtube.com/@southconnectionyt?si=ENHYbtfjdL54v5C2"
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.channelButton}
                        >
                            Subscribe to Our Channel
                        </a>
                    </div>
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
