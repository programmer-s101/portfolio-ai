import React from 'react';
import styles from './SkillsSection.module.css';
import { skillCategories } from '@/data/skills';

export default function SkillsSection() {
  return (
    <section className={styles.skillsContainer} id="skills">
      <div className={styles.headingWrapper}>
        <h2 className={styles.title}>
          Arsenal
          <span className={styles.titleLines}></span>
        </h2>
      </div>

      <div className={styles.grid}>
        {skillCategories.map((category) => (
          <div key={category.title} className={styles.categoryCard}>
            <h3 className={styles.categoryTitle}>{category.title}</h3>
            
            <div className={styles.skillsList}>
              {category.skills.map((skill) => (
                <span key={skill} className={styles.skillItem}>{skill}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
