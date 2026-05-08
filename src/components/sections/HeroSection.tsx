import { ArrowRight, Play } from 'lucide-react';
import styles from './HeroSection.module.css';

export default function HeroSection() {
  return (
    <section className={styles.hero} id="home">
      <div className={styles.bgGlow} aria-hidden="true" />
      <div className={styles.bgGlow2} aria-hidden="true" />
      <div className={styles.inner}>
        <div className={styles.badge}>🚀 Now in public beta — Join 10,000+ teams</div>
        <h1 className={styles.heading}>
          Ignite Your Business with
          <span className={styles.highlight}> RedSpark</span>
        </h1>
        <p className={styles.subheading}>
          The all-in-one platform that helps ambitious teams move faster, collaborate smarter,
          and build products the world loves — powered by the relentless energy of red.
        </p>
        <div className={styles.actions}>
          <a href="#careers" className={styles.primaryBtn}>
            Start Free Trial <ArrowRight size={18} />
          </a>
          <button className={styles.secondaryBtn}>
            <span className={styles.playCircle}><Play size={14} fill="currentColor" /></span>
            Watch Demo
          </button>
        </div>
        <div className={styles.socialProof}>
          <div className={styles.avatars}>
            {['A','B','C','D','E'].map((l) => (
              <div key={l} className={styles.avatar}>{l}</div>
            ))}
          </div>
          <p className={styles.proofText}>
            <strong>10,000+</strong> teams already on board
          </p>
        </div>
      </div>

      {/* Hero visual */}
      <div className={styles.visual}>
        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <span className={styles.dot} style={{ background: '#ff5f57' }} />
            <span className={styles.dot} style={{ background: '#febc2e' }} />
            <span className={styles.dot} style={{ background: '#28c840' }} />
            <span className={styles.cardTitle}>Dashboard — RedSpark</span>
          </div>
          <div className={styles.cardBody}>
            <div className={styles.metricRow}>
              <MetricCard label="Revenue" value="$128K" change="+24%" />
              <MetricCard label="Users" value="10.4K" change="+18%" />
              <MetricCard label="Uptime" value="99.9%" change="+0.1%" />
            </div>
            <div className={styles.chartPlaceholder}>
              {[40,65,50,80,60,90,75,95,70,85].map((h, i) => (
                <div
                  key={i}
                  className={styles.bar}
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
            <div className={styles.activityList}>
              {[
                { text: 'New signup: alex@company.com', time: '2m ago' },
                { text: 'Deploy succeeded ✓', time: '5m ago' },
                { text: 'Revenue milestone: $100K!', time: '1h ago' },
              ].map((item) => (
                <div key={item.text} className={styles.activityItem}>
                  <span className={styles.activityDot} />
                  <span className={styles.activityText}>{item.text}</span>
                  <span className={styles.activityTime}>{item.time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

type MetricCardProps = { label: string; value: string; change: string };
function MetricCard({ label, value, change }: MetricCardProps) {
  return (
    <div className={styles.metric}>
      <span className={styles.metricLabel}>{label}</span>
      <span className={styles.metricValue}>{value}</span>
      <span className={styles.metricChange}>{change}</span>
    </div>
  );
}
