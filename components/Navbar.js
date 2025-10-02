'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useLanguage } from '@/contexts/LanguageContext';
import { i18n, languages } from '@/lib/i18n-config';
import styles from './Navbar.module.css';

const navItems = [
  { key: 'home', href: '/' },
  { key: 'about', href: '/about' },
  { key: 'services', href: '/services' },
  { key: 'portfolio', href: '/portfolio' },
  { key: 'blog', href: '/blog' },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const { locale, changeLocale, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    const handleEscape = (e) => {
      if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [mobileMenuOpen]);

  const isActive = (href) => {
    if (href === '/') {
      return pathname === '/';
    }
    return pathname.startsWith(href);
  };

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
      <nav className={styles.navbar} role="navigation" aria-label="Main navigation">
        <div className={styles.navContainer}>
          {/* Logo & Brand */}
          <div className={styles.brand}>
            <Link href="/" className={styles.logo} aria-label="Home">
              <div className={styles.logoMark}>JB</div>
              <span className={styles.brandName}>JustBetter</span>
            </Link>
          </div>

          {/* Separator */}
          <div className={styles.separator} aria-hidden="true"></div>

          {/* Desktop Navigation */}
          <ul className={styles.navMenu}>
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`${styles.navLink} ${isActive(item.href) ? styles.active : ''}`}
                  aria-current={isActive(item.href) ? 'page' : undefined}
                >
                  {t.nav[item.key]}
                </Link>
              </li>
            ))}
          </ul>

          {/* Language Switcher */}
          <div className={styles.langSwitcher}>
            {i18n.locales.map((lang) => (
              <button
                key={lang}
                onClick={() => changeLocale(lang)}
                className={`${styles.langButton} ${locale === lang ? styles.activeLang : ''}`}
                aria-label={`Switch to ${languages[lang]}`}
              >
                {lang.toUpperCase()}
              </button>
            ))}
          </div>

          {/* CTA Button */}
          <Link href="/contact" className={styles.ctaButton}>
            {t.nav.contact}
          </Link>

          {/* Mobile Hamburger */}
          <button
            className={styles.hamburger}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle navigation menu"
            aria-controls="mobile-menu"
          >
            <span className={`${styles.hamburgerLine} ${mobileMenuOpen ? styles.open : ''}`}></span>
            <span className={`${styles.hamburgerLine} ${mobileMenuOpen ? styles.open : ''}`}></span>
            <span className={`${styles.hamburgerLine} ${mobileMenuOpen ? styles.open : ''}`}></span>
          </button>
        </div>

        {/* Mobile Menu Drawer */}
        {mobileMenuOpen && (
          <>
            <div
              className={styles.overlay}
              onClick={() => setMobileMenuOpen(false)}
              aria-hidden="true"
            ></div>
            <div className={styles.mobileMenu} id="mobile-menu">
              <ul className={styles.mobileNavList}>
                {navItems.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={`${styles.mobileNavLink} ${isActive(item.href) ? styles.active : ''}`}
                      onClick={() => setMobileMenuOpen(false)}
                      aria-current={isActive(item.href) ? 'page' : undefined}
                    >
                      {t.nav[item.key]}
                    </Link>
                  </li>
                ))}

                {/* Mobile Language Switcher */}
                <li className={styles.mobileLangSwitcher}>
                  {i18n.locales.map((lang) => (
                    <button
                      key={lang}
                      onClick={() => changeLocale(lang)}
                      className={`${styles.mobileLangButton} ${locale === lang ? styles.activeLang : ''}`}
                      aria-label={`Switch to ${languages[lang]}`}
                    >
                      {lang.toUpperCase()}
                    </button>
                  ))}
                </li>

                <li>
                  <Link
                    href="/contact"
                    className={styles.mobileCtaButton}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {t.nav.contact}
                  </Link>
                </li>
              </ul>
            </div>
          </>
        )}
      </nav>
    </header>
  );
}
