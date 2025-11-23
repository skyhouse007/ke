import React from 'react';
import ProjectCard from '../components/ProjectCard.jsx';
import styles from '../styles/Projects.module.css';
import projects from '../data/projects';

const ProjectsPage = () => {
    return (
        <div className={styles.projectsPage}>
            <h1 className={styles.pageTitle}>Our Bangalore Projects</h1>
            <p className={styles.subtitle}>Discover Premium Properties Across Bangalore's Prime Locations</p>
            <div className={styles.projectsGrid}>
                {projects.map(project => (
                    <ProjectCard
                        key={project.id}
                        {...project}
                    />
                ))}
            </div>
        </div>
    );
};

export default ProjectsPage;
