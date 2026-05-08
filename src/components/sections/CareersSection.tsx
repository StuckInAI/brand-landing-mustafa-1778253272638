import { useState } from 'react';
import { MapPin, Clock, Briefcase, ChevronDown, ChevronUp, ArrowRight } from 'lucide-react';
import styles from './CareersSection.module.css';
import type { JobOpening } from '@/types';

const jobs: JobOpening[] = [
  {
    id: 1,
    title: 'Senior Frontend Engineer',
    department: 'Engineering',
    location: 'San Francisco, CA / Remote',
    type: 'Full-time',
    description:
      'We are looking for a passionate Senior Frontend Engineer to help build beautiful, performant user interfaces. You will work closely with product and design to deliver world-class experiences using React, TypeScript, and modern tooling.',
  },
  {
    id: 2,
    title: 'Backend Engineer (Go)',
    department: 'Engineering',
    location: 'Remote - Worldwide',
    type: 'Full-time',
    description:
      'Join our backend team to design and build the high-throughput APIs and data pipelines that power RedSpark. Experience with Go, Postgres, and distributed systems is a plus.',
  },
  {
    id: 3,
    title: 'Product Designer',
    department: 'Design',
    location: 'New York, NY / Remote',
    type: 'Full-time',
    description:
      'Shape the future of how teams build software. As a Product Designer at RedSpark, you will own end-to-end design for core product flows - from discovery and research through to pixel-perfect Figma specs.',
  },
  {
    id: 4,
    title: 'Growth Marketing Manager',
    department: 'Marketing',
    location: 'Remote - US',
    type: 'Full-time',
    description:
      "Drive user acquisition, activation, and retention strategies. You'll run experiments across paid, content, and partnership channels to fuel our next stage of growth.",
  },
  {
    id: 5,
    title: 'Developer Advocate',
    department: 'Community',
    location: 'Remote - Worldwide',
    type: 'Full-time',
    description:
      'Be the bridge between RedSpark and its developer community. Create content, speak at conferences, and help developers get the most out of the platform.',
  },
];

const perks = [
  { emoji: '\uD83C\uDF0D', title: 'Remote First', desc: 'Work from anywhere in the world.' },
  { emoji: '\uD83D\uDCB0', title: 'Competitive Pay', desc: 'Top-of-market salary + equity.' },
  { emoji: '\uD83C\uDFE5', title: 'Full Benefits', desc: 'Medical, dental, vision covered.' },
  { emoji: '\uD83D\uDCDA', title: 'Learning Budget', desc: '$2,000 / year for growth.' },
  { emoji: '\uD83C\uDFD6\uFE0F', title: 'Unlimited PTO', desc: 'Rest and recharge on your terms.' },
  { emoji: '\u26A1', title: 'Home Office', desc: '$1,500 setup stipend.' },
];

const departments = ['All', ...Array.from(new Set(jobs.map((j) => j.department)))];

export default function CareersSection() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const filtered = activeFilter === 'All' ? jobs : jobs.filter((j) => j.department === activeFilter);

  const toggleExpand = (id: number) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section className={styles.section} id="careers">
      <div className={styles.inner}>
        {/* Header */}
        <div className={styles.sectionHead}>
          <div className={styles.tag}>Careers</div>
          <h2 className={styles.heading}>
            Join the team behind <span className={styles.red}>RedSpark</span>
          </h2>
          <p className={styles.subheading}>
            We're a remote-friendly, mission-driven team building the future of developer tooling.
            Come work on hard problems with kind, brilliant people.
          </p>
        </div>

        {/* Perks */}
        <div className={styles.perksGrid}>
          {perks.map((perk) => (
            <div key={perk.title} className={styles.perkCard}>
              <span className={styles.perkEmoji}>{perk.emoji}</span>
              <div>
                <p className={styles.perkTitle}>{perk.title}</p>
                <p className={styles.perkDesc}>{perk.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className={styles.filterRow}>
          {departments.map((dept) => (
            <button
              key={dept}
              className={`${styles.filterBtn} ${activeFilter === dept ? styles.filterActive : ''}`}
              onClick={() => setActiveFilter(dept)}
            >
              {dept}
            </button>
          ))}
        </div>

        {/* Job List */}
        <div className={styles.jobList}>
          {filtered.map((job) => {
            const isOpen = expandedId === job.id;
            return (
              <div key={job.id} className={`${styles.jobCard} ${isOpen ? styles.jobCardOpen : ''}`}>
                <button className={styles.jobHeader} onClick={() => toggleExpand(job.id)}>
                  <div className={styles.jobMeta}>
                    <span className={styles.jobDept}>{job.department}</span>
                    <h3 className={styles.jobTitle}>{job.title}</h3>
                    <div className={styles.jobTags}>
                      <span className={styles.jobTag}>
                        <MapPin size={13} /> {job.location}
                      </span>
                      <span className={styles.jobTag}>
                        <Clock size={13} /> {job.type}
                      </span>
                      <span className={styles.jobTag}>
                        <Briefcase size={13} /> {job.department}
                      </span>
                    </div>
                  </div>
                  <span className={styles.chevron}>
                    {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                  </span>
                </button>
                {isOpen && (
                  <div className={styles.jobBody}>
                    <p className={styles.jobDesc}>{job.description}</p>
                    <a href="#contact" className={styles.applyBtn}>
                      Apply Now <ArrowRight size={16} />
                    </a>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <p className={styles.openNote}>
          Don't see a perfect fit?{' '}
          <a href="#contact" className={styles.openLink}>Send us your resume</a>{' '}
          and we'll keep you in mind.
        </p>
      </div>
    </section>
  );
}
