'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/contexts/LanguageContext';
import styles from './Hero.module.css';

const rotatingWords = ['web apps', 'mobile apps', 'websites', 'eCommerce'];

export default function Hero() {
  const { t } = useLanguage();
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [tiltX, setTiltX] = useState(0);
  const [tiltY, setTiltY] = useState(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const mockupRef = useRef(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const handleChange = () => setPrefersReducedMotion(mediaQuery.matches);
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const interval = setInterval(() => {
      setCurrentWordIndex((prev) => (prev + 1) % rotatingWords.length);
    }, 2000);

    return () => clearInterval(interval);
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const handleMouseMove = (e) => {
      if (!mockupRef.current) return;

      const rect = mockupRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const deltaX = (x - centerX) / centerX;
      const deltaY = (y - centerY) / centerY;

      setTiltX(deltaY * 8);
      setTiltY(deltaX * -8);
    };

    const handleMouseLeave = () => {
      setTiltX(0);
      setTiltY(0);
    };

    const mockup = mockupRef.current;
    if (mockup) {
      mockup.addEventListener('mousemove', handleMouseMove);
      mockup.addEventListener('mouseleave', handleMouseLeave);
    }

    return () => {
      if (mockup) {
        mockup.removeEventListener('mousemove', handleMouseMove);
        mockup.removeEventListener('mouseleave', handleMouseLeave);
      }
    };
  }, [prefersReducedMotion]);

  return (
    <section className={styles.hero} aria-label="Hero section">
      <div className={styles.container}>
        {/* Left Column - Text */}
        <div className={styles.content}>
          <span className={styles.kicker}>{t.hero.kicker}</span>

          <h1 className={styles.heading}>
            {t.hero.h1Line1}
            <br />
            {t.hero.h1Line2}
          </h1>

          <p className={styles.subhead}>
            {t.hero.subheadStart}{' '}
            <span className={styles.rotatingWord} aria-live="polite" aria-atomic="true">
              {rotatingWords[currentWordIndex]}
            </span>
            {t.hero.subheadEnd}
          </p>

          <div className={styles.ctaGroup}>
            <Link href="/contact" className={styles.ctaPrimary}>
              {t.hero.ctaPrimary}
              <span className={styles.arrow} aria-hidden="true">→</span>
            </Link>
            <Link href="/portfolio" className={styles.ctaSecondary}>
              {t.hero.ctaSecondary}
            </Link>
          </div>

          <div className={styles.proofBar}>
            <div className={styles.stats}>
              <span className={styles.stat}>120+ {t.hero.projects}</span>
              <span className={styles.statDivider} aria-hidden="true">·</span>
              <span className={styles.stat}>4.9★ {t.hero.rating}</span>
              <span className={styles.statDivider} aria-hidden="true">·</span>
              <span className={styles.stat}>7 {t.hero.countries}</span>
            </div>
            <div className={styles.clientLogos} aria-label="Client logos">
              {/* Placeholder for client logos */}
              <div className={styles.logoPlaceholder}>Logo 1</div>
              <div className={styles.logoPlaceholder}>Logo 2</div>
              <div className={styles.logoPlaceholder}>Logo 3</div>
              <div className={styles.logoPlaceholder}>Logo 4</div>
            </div>
          </div>
        </div>

        {/* Right Column - Visual */}
        <div
          className={styles.visual}
          ref={mockupRef}
          style={{
            transform: prefersReducedMotion
              ? 'none'
              : `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`,
          }}
        >
          <div className={styles.mockup}>
            <video
              className={styles.video}
              autoPlay
              loop
              muted
              playsInline
              poster="/hero-mockup-poster.webp"
              aria-label="Product demonstration video"
            >
              <source src="/hero-demo.mp4" type="video/mp4" />
              <source src="/hero-demo.webm" type="video/webm" />
            </video>
          </div>
        </div>
      </div>
    </section>
  );
}
