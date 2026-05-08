import { Zap, Mail, Phone, MapPin, Github, Twitter, Linkedin, Instagram } from 'lucide-react';
import styles from './Footer.module.css';
import type { FooterSection } from '@/types';

const footerSections: FooterSection[] = [
  {
    heading: 'Product',
    links: [
      { label: 'Features', href: '#features' },
      { label: 'Pricing', href: '#' },
      { label: 'Changelog', href: '#' },
      { label: 'Roadmap', href: '#' },
    ],
  },
  {
    heading: 'Company',
    links: [
      { label: 'About Us', href: '#' },
      { label: 'Blog', href: '#' },
      { label: 'Careers', href: '#careers' },
      { label: 'Press', href: '#' },
    ],
  },
  {
    heading: 'Support',
    links: [
      { label: 'Help Center', href: '#' },
      { label: 'Community', href: '#' },
      { label: 'Status', href: '#' },
      { label: 'Contact', href: '#contact' },
    ],
  },
  {
    heading: 'Legal',
    links: [
      { label: 'Privacy Policy', href: '#' },
      { label: 'Terms of Service', href: '#' },
      { label: 'Cookie Policy', href: '#' },
      { label: 'GDPR', href: '#' },
    ],
  },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer} id="contact">
      <div className={styles.inner}>
        {/* Top row */}
        <div className={styles.top}>
          {/* Brand */}
          <div className={styles.brand}>
            <a href="#home" className={styles.logo}>
              <Zap size={26} className={styles.logoIcon} />
              <span className={styles.logoText}>RedSpark</span>
            </a>
            <p className={styles.tagline}>
              Igniting innovation and powering ambitious teams worldwide.
            </p>
            <div className={styles.contact}>
              <span className={styles.contactItem}>
                <Mail size={15} /> hello@redspark.io
              </span>
              <span className={styles.contactItem}>
                <Phone size={15} /> +1 (555) 000-1234
              </span>
              <span className={styles.contactItem}>
                <MapPin size={15} /> San Francisco, CA
              </span>
            </div>
            <div className={styles.socials}>
              <a href="#" aria-label="Twitter" className={styles.socialLink}><Twitter size={18} /></a>
              <a href="#" aria-label="Github" className={styles.socialLink}><Github size={18} /></a>
              <a href="#" aria-label="LinkedIn" className={styles.socialLink}><Linkedin size={18} /></a>
              <a href="#" aria-label="Instagram" className={styles.socialLink}><Instagram size={18} /></a>
            </div>
          </div>

          {/* Link columns */}
          <div className={styles.linksGrid}>
            {footerSections.map((section) => (
              <div key={section.heading} className={styles.linkColumn}>
                <h4 className={styles.columnHeading}>{section.heading}</h4>
                <ul className={styles.linkList}>
                  {section.links.map((link) => (
                    <li key={link.label}>
                      <a href={link.href} className={styles.footerLink}>{link.label}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className={styles.bottom}>
          <p className={styles.copyright}>
            &copy; {year} RedSpark, Inc. All rights reserved.
          </p>
          <p className={styles.madeWith}>
            Made with ❤️ and a spark of red
          </p>
        </div>
      </div>
    </footer>
  );
}
