import { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../translations';
import './Header.css';

const Header = () => {
  const { language, isRTL, toggleLanguage } = useLanguage();
  const t = translations[language].nav;
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  const navItems = [
    { id: 'home', label: t.home },
    { id: 'services', label: t.services },
    { id: 'projects', label: t.projects },
    { id: 'reviews', label: t.reviews },
    { id: 'contact', label: t.contact }
  ];

  return (
    <header className={`header ${isScrolled ? 'scrolled' : ''} ${isRTL ? 'rtl' : 'ltr'}`}>
      <div className="header-container">
        {isRTL ? (
          <>
            <button className="lang-switch" onClick={toggleLanguage}>
              {t.switchLanguage}
            </button>
            <nav className={`nav-menu ${isMobileMenuOpen ? 'open' : ''}`}>
              {navItems.map(item => (
                <button
                  key={item.id}
                  className="nav-link"
                  onClick={() => scrollToSection(item.id)}
                >
                  {item.label}
                </button>
              ))}
            </nav>
            <button
              className="mobile-menu-btn"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              <span className={`hamburger ${isMobileMenuOpen ? 'open' : ''}`}></span>
            </button>
            <div className="logo-placeholder">
              <img  src="/logo.svg"  alt="Al-Roush Logo"  style={{ height: "60px" }} />
            </div>
          </>
        ) : (
          <>
            <div className="logo-placeholder">
              <img src="/logo.svg" alt="Al-Roush Logo" style={{ height: "60px" }}/>
            </div>
            <button
              className="mobile-menu-btn"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              <span className={`hamburger ${isMobileMenuOpen ? 'open' : ''}`}></span>
            </button>
            <nav className={`nav-menu ${isMobileMenuOpen ? 'open' : ''}`}>
              {navItems.map(item => (
                <button
                  key={item.id}
                  className="nav-link"
                  onClick={() => scrollToSection(item.id)}
                >
                  {item.label}
                </button>
              ))}
            </nav>
            <button className="lang-switch" onClick={toggleLanguage}>
              {t.switchLanguage}
            </button>
          </>
        )}
      </div>
    </header>
  );
};

export default Header;
