import { Zap, Shield, BarChart2, Globe, Layers, Headphones } from 'lucide-react';
import styles from './FeaturesSection.module.css';
import type { Feature } from '@/types';

const features: Feature[] = [
  {
    icon: 'Zap',
    title: 'Lightning Fast',
    description: 'Deploy in seconds, not hours. Our optimized infrastructure ensures your apps are always blazing fast.',
  },
  {
    icon: 'Shield',
    title: 'Enterprise Security',
    description: 'SOC2 compliant, end-to-end encrypted, and built with security-first principles to protect your data.',
  },
  {
    icon: 'BarChart2',
    title: 'Deep Analytics',
    description: 'Understand your users like never before with real-time dashboards and actionable insights.',
  },
  {
    icon: 'Globe',
    title: 'Global CDN',
    description: 'Serve content from 200+ edge locations worldwide to deliver sub-100ms experiences globally.',
  },
  {
    icon: 'Layers',
    title: 'Modular & Scalable',
    description: 'Start small and grow endlessly. Our composable architecture scales with your ambitions.',
  },
  {
    icon: 'Headphones',
    title: '24/7 Support',
    description: 'Expert help whenever you need it. Our dedicated support team is always just a message away.',
  },
];

const IconMap: Record<string, React.ReactNode> = {
  Zap: <Zap size={26} />,
  Shield: <Shield size={26} />,
  BarChart2: <BarChart2 size={26} />,
  Globe: <Globe size={26} />,
  Layers: <Layers size={26} />,
  Headphones: <Headphones size={26} />,
};

import React from 'react';

export default function FeaturesSection() {
  return (
    <section className={styles.section} id="features">
      <div className={styles.inner}>
        <div className={styles.sectionHead}>
          <div className={styles.tag}>Why RedSpark</div>
          <h2 className={styles.heading}>Everything you need to <span className={styles.red}>move fast</span></h2>
          <p className={styles.subheading}>
            A complete platform that eliminates tooling complexity so your team can focus on what matters.
          </p>
        </div>
        <div className={styles.grid}>
          {features.map((f) => (
            <div key={f.title} className={styles.card}>
              <div className={styles.iconWrap}>
                {IconMap[f.icon]}
              </div>
              <h3 className={styles.cardTitle}>{f.title}</h3>
              <p className={styles.cardDesc}>{f.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
