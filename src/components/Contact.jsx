import { useLanguage } from '../context/LanguageContext';
import { translations } from '../translations';
import './Contact.css';

const Contact = () => {
  const { language, isRTL } = useLanguage();
  const t = translations[language].contact;

  return (
    <section id="contact" className={`contact ${isRTL ? 'rtl' : 'ltr'}`}>
      <div className="contact-container">
        <h2 className="section-title">{t.title}</h2>
        <div className="contact-grid">
          <a href="tel:0501515306" className="contact-card phone-card">
            <div className="card-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
              </svg>
            </div>
            <div className="card-content">
              <span className="card-label">{t.phone1}</span>
              <span className="card-value">050 1515 306</span>
            </div>
            <div className="card-arrow">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </div>
          </a>

          <a href="https://wa.me/966549753062" target="_blank" rel="noopener noreferrer" className="contact-card whatsapp-card">
            <div className="card-icon">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5-5.259c0-5.42 4.417-9.834 9.856-9.834 2.628 0 5.097 1.025 6.96 2.876a9.809 9.809 0 012.853 6.958c-.003 5.42-4.417 9.834-9.856 9.834m8.344-18.197A13.87 13.87 0 0012.05 0C5.395 0 .003 5.383 0 12.02c0 2.117.553 4.181 1.604 6.008L0 24l6.104-1.601a13.903 13.903 0 006.618 1.685h.006c6.654 0 12.047-5.383 12.05-12.017a11.95 11.95 0 00-3.528-8.498z"/>
              </svg>
            </div>
            <div className="card-content">
              <span className="card-label">{t.phone2}</span>
              <span className="card-value">054 9753 062</span>
            </div>
            <div className="card-arrow">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </div>
          </a>

          <a href="mailto:alroushc@gmail.com" className="contact-card email-card">
            <div className="card-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="2" y="4" width="20" height="16" rx="2"/>
                <path d="M22 6L12 13L2 6"/>
              </svg>
            </div>
            <div className="card-content">
              <span className="card-label">{t.email}</span>
              <span className="card-value">alroushc@gmail.com</span>
            </div>
            <div className="card-arrow">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </div>
          </a>

          <div className="contact-card location-card">
            <div className="card-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                <circle cx="12" cy="10" r="3"/>
              </svg>
            </div>
            <div className="card-content">
              <span className="card-label">{language === 'ar' ? 'الموقع' : 'Location'}</span>
              <span className="card-value">{t.location}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
