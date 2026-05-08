import styles from './TestimonialsSection.module.css';
import type { Testimonial } from '@/types';

const testimonials: Testimonial[] = [
  {
    name: 'Sarah Chen',
    role: 'CTO at NovaTech',
    quote: 'RedSpark completely changed how we ship software. We went from 2-week cycles to daily deploys. The analytics alone paid for the subscription in the first month.',
    avatar: 'SC',
  },
  {
    name: 'Marcus Rivera',
    role: 'Lead Engineer at Arcadia',
    quote: "The developer experience is second to none. It's the first platform that genuinely feels like it was built for engineers, not just managers.",
    avatar: 'MR',
  },
  {
    name: 'Priya Nair',
    role: 'Product Manager at Stellar',
    quote: "Our team velocity doubled within the first quarter. RedSpark isn't just a tool - it's a competitive advantage.",
    avatar: 'PN',
  },
];

export default function TestimonialsSection() {
  return (
    <section className={styles.section} id="testimonials">
      <div className={styles.inner}>
        <div className={styles.sectionHead}>
          <div className={styles.tag}>Testimonials</div>
          <h2 className={styles.heading}>Loved by <span className={styles.red}>builders</span></h2>
          <p className={styles.subheading}>
            Don't take our word for it - hear from the teams who ship with RedSpark every day.
          </p>
        </div>
        <div className={styles.grid}>
          {testimonials.map((t) => (
            <div key={t.name} className={styles.card}>
              <p className={styles.quote}>"{t.quote}"</p>
              <div className={styles.author}>
                <div className={styles.avatar}>{t.avatar}</div>
                <div>
                  <p className={styles.name}>{t.name}</p>
                  <p className={styles.role}>{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
