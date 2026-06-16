import { useLanguage } from '../context/LanguageContext';
import { translations } from '../translations';
import './Services.css';

const serviceIcons = [
  <svg key="supply" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="8" y="20" width="48" height="32" rx="4"/>
    <circle cx="20" cy="36" r="6"/>
    <circle cx="44" cy="36" r="6"/>
    <line x1="26" y1="36" x2="38" y2="36"/>
    <path d="M24 52L26 56H38L34 52"/>
    <path d="M8 20C8 16 10 8 32 8C54 8 56 16 56 20"/>
  </svg>,
  <svg key="duct" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="4" y="16" width="56" height="12" rx="2"/>
    <rect x="4" y="36" width="56" height="12" rx="2"/>
    <line x1="16" y1="28" x2="16" y2="36"/>
    <line x1="32" y1="28" x2="32" y2="36"/>
    <line x1="48" y1="28" x2="48" y2="36"/>
    <path d="M8 48V56H56V48"/>
  </svg>,
  <svg key="piping" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.5">
    <path d="M8 48L24 32L40 48L56 16"/>
    <circle cx="24" cy="32" r="4"/>
    <circle cx="40" cy="48" r="4"/>
    <path d="M52 16H56V20"/>
    <path d="M24 8V24"/>
    <rect x="20" y="8" width="8" height="4" rx="1"/>
  </svg>,
  <svg key="install" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="12" y="16" width="40" height="24" rx="4"/>
    <path d="M20 40V52"/>
    <path d="M44 40V52"/>
    <path d="M16 52H24"/>
    <path d="M40 52H48"/>
    <circle cx="32" cy="28" r="6"/>
    <path d="M32 22V28L36 32"/>
    <path d="M18 16L32 8L46 16"/>
  </svg>,
  <svg key="maintenance" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="32" cy="32" r="20"/>
    <path d="M32 20V32L40 40"/>
    <path d="M32 8V14"/>
    <path d="M32 50V56"/>
    <path d="M8 32H14"/>
    <path d="M50 32H56"/>
    <path d="M14 14L18 18"/>
    <path d="M46 46L50 50"/>
    <path d="M50 14L46 18"/>
    <path d="M18 46L14 50"/>
  </svg>
];

const Services = () => {
  const { language, isRTL } = useLanguage();
  const t = translations[language].services;

  return (
    <section id="services" className={`services ${isRTL ? 'rtl' : 'ltr'}`}>
      <div className="services-container">
        <h2 className="section-title">{t.title}</h2>
        <div className="services-grid">
          {t.items.map((service, index) => (
            <div key={index} className="service-card">
              <div className="service-icon">
                {serviceIcons[index]}
              </div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-description">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
