import React from 'react';
import { useParams } from 'react-router-dom';
import styles from '../styles/ProjectDetail.module.css';
import projects from '../data/projects';

const ProjectDetail = () => {
    const { id } = useParams();
    const project = projects.find(p => p.id === id);

    if (!project) {
        return <div style={{ padding: '2rem' }}>Project not found</div>;
    }

    return (
        <div className={styles.projectDetail}>
            <div 
                className={styles.heroSection}
                style={{ backgroundImage: `url(${project.heroImage || project.image})` }}
            >
                <div className={styles.heroContent}>
                    <h1 className={styles.projectTitle}>{project.title}</h1>
                    <p className={styles.location}>{project.location}</p>
                </div>
            </div>

            <div className={styles.content}>
                <div className={styles.overview}>
                    <div className={styles.overviewItem}>
                        <h3 className={styles.overviewTitle}>Price</h3>
                        <p>{project.price}</p>
                    </div>
                    <div className={styles.overviewItem}>
                        <h3 className={styles.overviewTitle}>Configs</h3>
                        <p>{project.configs}</p>
                    </div>
                    <div className={styles.overviewItem}>
                        <h3 className={styles.overviewTitle}>Size</h3>
                        <p>{project.size}</p>
                    </div>
                    <div className={styles.overviewItem}>
                        <h3 className={styles.overviewTitle}>Possession</h3>
                        <p>{project.possession}</p>
                    </div>
                </div>

                <p className={styles.description}>{project.description}</p>

                <div className={styles.amenities}>
                    <h2>Amenities</h2>
                    <div className={styles.amenitiesGrid}>
                        {(project.amenities || []).map(amenity => (
                            <div key={amenity} className={styles.amenityItem}>
                                <span>{amenity}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {project.nearbyPlaces && (
                    <div className={styles.location}>
                        <h2>Nearby Places</h2>
                        <ul>
                            {project.nearbyPlaces.map(place => (
                                <li key={place}>{place}</li>
                            ))}
                        </ul>
                    </div>
                )}

                <div className={styles.contactSection}>
                    <h2>Interested in this project?</h2>
                    <p>Schedule a site visit or get more details</p>
                    <a href="/contact" className={styles.contactButton}>Contact Us</a>
                </div>
            </div>
        </div>
    );
};

export default ProjectDetail;