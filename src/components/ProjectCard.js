    `       import React from 'react';

const ProjectCard = ({ project }) => {
    return (
        <div className="project-card">
            <h2>{project.name}</h2>
            <p>{project.description}</p>
            {/* Add more project details here */}
        </div>
    );
};

export default ProjectCard;