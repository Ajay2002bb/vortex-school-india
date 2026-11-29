import React from 'react';
import styles from '../styles/App.module.css';

const questions = [
  ['Who can join the programs?', 'Anyone exploring practical learning opportunities can register interest; program suitability is confirmed in follow-up.'],
  ['Will I receive confirmation?', 'The registration API confirms submission. Follow-up contact is not guaranteed within a fixed time.'],
];

export default function FAQ() {
  return (
    <section className={`${styles.section} ${styles.faqSection}`} id="faq" aria-labelledby="faq-heading">
      <div className={styles.container}>
        <h2 id="faq-heading">Frequently asked questions</h2>
        <div className={styles.faqList}>
          {questions.map(([question, answer]) => (
            <details className={styles.faqItem} key={question}>
              <summary>{question}</summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
