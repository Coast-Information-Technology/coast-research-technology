import Link from 'next/link';
import CapabilityMotion from './CapabilityMotion';
import styles from './hero.module.css';

export default function HeroSection() {
  return (
    <section className={styles.hero} aria-labelledby="crt-home-heading">
      <div className={styles.layout}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
            >
              <path d="M12 2 21 7v10l-9 5-9-5V7l9-5z" />
              <path d="m3 7 9 5 9-5M12 12v10" />
            </svg>
            COAST RESEARCH TECHNOLOGY
          </p>
          <h1 id="crt-home-heading" className={styles.heading}>
            Systems Built.
            <br />
            <span>Capability Developed.</span>
          </h1>
          <p className={styles.lead}>
            At Coast Research Technology, we build and improve technology
            systems that solve real problems. We also train people to understand
            technology, think independently, and develop the skills to create,
            maintain, and improve those systems.
          </p>
          <p className={styles.lead}>
            Through engineering, practical training, and real-world projects, we
            help individuals and organizations turn knowledge and ideas into
            working solutions.
          </p>
          <div className={styles.ctas}>
            <Link href="/training" className={styles.primary}>
              Explore Training <span aria-hidden="true">→</span>
            </Link>
            <Link href="/systems-engineering" className={styles.secondary}>
              Explore Systems Engineering <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
        <CapabilityMotion />
      </div>
      <div className={styles.footline} aria-label="Our capability model">
        <strong>How CRT creates value</strong>
        <div>
          <span>Develop Capability</span>
          <span aria-hidden="true">→</span>
          <span>Demonstrate Capability</span>
          <span aria-hidden="true">→</span>
          <span>Extend Capability Into The World</span>
        </div>
      </div>
    </section>
  );
}
