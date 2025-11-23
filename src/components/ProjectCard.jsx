import React from 'react';
import styles from '../styles/ProjectCard.module.css';

const ProjectCard = ({ id, title, location, description, image }) => {
    const handleImageError = (e) => {
        e.target.onerror = null;
        e.target.src = '/images/placeholder.svg';
    };

    return (
        <div className={styles.projectCard}>
            <img 
                src={image} 
                alt={title} 
                className={styles.projectImage}
                onError={handleImageError}
            />
            <div className={styles.projectContent}>
                <h3 className={styles.projectTitle}>{title}</h3>
                <p className={styles.projectLocation}>{location}</p>
                <p className={styles.projectDescription}>{description}</p>
                <a href={`/projects/${id}`} className={styles.viewButton}>
                    View Details
                </a>
            </div>
        </div>
    );
};

export default ProjectCard;