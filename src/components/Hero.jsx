import React from 'react';
import styles from '../styles/App.module.css';

export default function Hero() {
  return (
    <section className={styles.hero} id="top" aria-labelledby="hero-heading">
      <div className={styles.heroInner}>
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}>LEARN WITH PURPOSE</p>
          <h1 id="hero-heading">Practical skills for a changing world</h1>
          <p className={styles.heroText}>Explore focused learning programs designed to help students build confidence, creativity and career-ready skills.</p>
          <a className={styles.primaryButton} href="#programs">Explore programs</a>
        </div>
        <img
  className={styles.heroImage}
  src="/assets/learning_illustration.webp"
  alt="Learning illustration"
  loading="eager"
/>
      </div>
    </section>
  );
}
