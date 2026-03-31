import React from 'react';
import styles from './WorkSection.module.css';
import { projects } from '@/data/projects';

export default function WorkSection() {
  return (
    <section className={styles.workContainer} id="work">
      <div className={styles.headingWrapper}>
        <h2 className={styles.title}>
          Intelligence Deployed
          <span className={styles.titleLines}></span>
        </h2>
      </div>

      <div className={styles.grid}>
        {projects.map((project) => (
          <div key={project.id} className={`${styles.card} glass-panel`}>
            <div className={styles.cardContent}>
              <h3 className={styles.projectTitle}>{project.title}</h3>
              <p className={styles.projectDescription}>{project.description}</p>
              
              <div className={styles.tagsContainer}>
                {project.tags.map((tag) => (
                  <span key={tag} className={styles.tag}>{tag}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
