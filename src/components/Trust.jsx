import { useLanguage } from '../context/LanguageContext';
import { translations } from '../translations';
import './Trust.css';

const Trust = () => {
  const { language, isRTL } = useLanguage();
  const t = translations[language].trust;

  return (
    <section className={`trust ${isRTL ? 'rtl' : 'ltr'}`}>
      <div className="trust-container">
        <div className="trust-badge">
          <div className="carrier-logo">
            {/* <svg viewBox="0 0 100 40" fill="none">
              <rect x="2" y="2" width="96" height="36" rx="4" stroke="#00A3E0" strokeWidth="3" fill="white"/>
              <text x="50" y="26" textAnchor="middle" fill="#00A3E0" fontWeight="bold" fontSize="16">CARRIER</text>
            </svg> */}
            <img src="/carrier-logo.png" alt="Al-Roush Logo" style={{ height: "60px" }}/>
          </div>
          <p className="trust-text">{t.authorizedDealer}</p>
        </div>
      </div>
    </section>
  );
};

export default Trust;
