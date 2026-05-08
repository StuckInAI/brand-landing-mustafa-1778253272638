import { ArrowRight, Sparkles } from 'lucide-react';
import styles from './CtaSection.module.css';

export default function CtaSection() {
  return (
    <section className={styles.section}>
      <div className={styles.glow} aria-hidden="true" />
      <div className={styles.inner}>
        <Sparkles size={40} className={styles.icon} />
        <h2 className={styles.heading}>
          Ready to ignite your growth?
        </h2>
        <p className={styles.subheading}>
          Join thousands of teams already building faster with RedSpark.
          Start your free 14-day trial today — no credit card required.
        </p>
        <div className={styles.actions}>
          <a href="#contact" className={styles.primaryBtn}>
            Start Free Trial <ArrowRight size={18} />
          </a>
          <a href="#features" className={styles.secondaryBtn}>
            Learn More
          </a>
        </div>
      </div>
    </section>
  );
}
