import styles from './StatsSection.module.css';
import type { Stat } from '@/types';

const stats: Stat[] = [
  { value: '10K+', label: 'Teams worldwide' },
  { value: '99.9%', label: 'Uptime guarantee' },
  { value: '$2B+', label: 'Revenue generated' },
  { value: '4.9★', label: 'Average rating' },
];

export default function StatsSection() {
  return (
    <section className={styles.section} id="stats">
      <div className={styles.inner}>
        {stats.map((stat) => (
          <div key={stat.label} className={styles.statCard}>
            <span className={styles.value}>{stat.value}</span>
            <span className={styles.label}>{stat.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
