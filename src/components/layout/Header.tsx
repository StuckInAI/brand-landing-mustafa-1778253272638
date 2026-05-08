import { useState } from 'react';
import { Menu, X, Zap } from 'lucide-react';
import clsx from 'clsx';
import styles from './Header.module.css';
import type { NavLink } from '@/types';

const navLinks: NavLink[] = [
  { label: 'Home', href: '#home' },
  { label: 'Features', href: '#features' },
  { label: 'About', href: '#stats' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Careers', href: '#careers' },
  { label: 'Contact', href: '#contact' },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = () => setMobileOpen(false);

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        {/* Logo */}
        <a href="#home" className={styles.logo}>
          <Zap size={28} className={styles.logoIcon} />
          <span className={styles.logoText}>RedSpark</span>
        </a>

        {/* Desktop Nav */}
        <nav className={styles.desktopNav}>
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className={styles.navLink}>
              {link.label}
            </a>
          ))}
        </nav>

        {/* CTA */}
        <a href="#contact" className={clsx(styles.ctaBtn, styles.desktopCta)}>
          Get Started
        </a>

        {/* Mobile toggle */}
        <button
          className={styles.menuBtn}
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav */}
      <div className={clsx(styles.mobileNav, { [styles.mobileNavOpen]: mobileOpen })}>
        {navLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className={styles.mobileNavLink}
            onClick={handleNavClick}
          >
            {link.label}
          </a>
        ))}
        <a href="#contact" className={styles.ctaBtn} onClick={handleNavClick}>
          Get Started
        </a>
      </div>
    </header>
  );
}
