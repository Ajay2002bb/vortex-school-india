import React, { useEffect, useState } from 'react';
import styles from '../styles/App.module.css';

const links = [
  { href: '#benefits', label: 'Benefits' },
  { href: '#programs', label: 'Programs' },
  { href: '#faq', label: 'FAQs' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, []);

  const closeMenu = () => setOpen(false);
  return (
    <header className={styles.header}>
      <div className={styles.headerInner}>
        <a className={styles.brand} href="#top" aria-label="Vortex School home" onClick={closeMenu}>
          <img src="/assets/vortex_school_logo.svg" alt="" />
          <span>VORTEX SCHOOL</span>
        </a>
        <button className={styles.menuToggle} type="button" aria-label={open ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={open} aria-controls="primary-navigation" onClick={() => setOpen(value => !value)}>
          <span aria-hidden="true">{open ? '×' : '☰'}</span>
        </button>
        <nav id="primary-navigation" className={`${styles.navigation} ${open ? styles.navigationOpen : ''}`} aria-label="Primary navigation">
          {links.map(link => <a key={link.href} href={link.href} onClick={closeMenu}>{link.label}</a>)}
          <a className={styles.navCta} href="#register" onClick={closeMenu}>Register now</a>
        </nav>
      </div>
    </header>
  );
}
