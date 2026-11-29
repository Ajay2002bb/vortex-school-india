import React from 'react';
import styles from '../styles/App.module.css';

const benefits = [
  ['Guided learning', 'Clear lessons and structured progress'],
  ['Practical projects', 'Apply knowledge with real activities'],
  ['Flexible pathways', 'Choose a program that fits your goals'],
];

export default function Benefits() {
  return (
    <section className={styles.section} id="benefits" aria-labelledby="benefits-heading">
      <div className={styles.container}>
        <h2 id="benefits-heading">Why Vortex School?</h2>
        <div className={styles.benefitGrid}>
          {benefits.map(([title, description]) => (
            <article className={styles.benefitCard} key={title}>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
