import React from 'react';
import styles from '../styles/App.module.css';

const programs = [
  { title: 'Digital Foundations', tagline: 'Build confident digital habits', description: 'Practical tools for everyday learning', image: '/assets/program_01.webp', alt: 'Blue Digital Foundations program illustration' },
  { title: 'Career Skills', tagline: 'Communicate and collaborate', description: 'Project-led communication skills', image: '/assets/program_02.webp', alt: 'Green Career Skills program illustration' },
  { title: 'Applied Technology', tagline: 'Create and solve problems', description: 'Hands-on exploration with guidance', image: '/assets/program_03.webp', alt: 'Orange Applied Technology program illustration' },
];

export default function Programs() {
  return (
    <section className={`${styles.section} ${styles.programSection}`} id="programs" aria-labelledby="programs-heading">
      <div className={styles.container}>
        <h2 id="programs-heading">Explore our programs</h2>
        <div className={styles.programGrid}>
          {programs.map(program => (
            <article className={styles.programCard} key={program.title}>
              <img src={program.image} alt={program.alt} loading="lazy" />
              <div className={styles.programCopy}>
                <h3>{program.title}</h3>
                <p className={styles.programTagline}>{program.tagline}</p>
                <p>{program.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
