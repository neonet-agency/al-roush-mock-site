import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../translations';
import './Projects.css';

const projectImages = [
  'https://images.pexels.com/photos/261394/pexels-photo-261394.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=800'
];

const Projects = () => {
  const { language, isRTL } = useLanguage();
  const t = translations[language].projects;
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section id="projects" className={`projects ${isRTL ? 'rtl' : 'ltr'}`}>
      <div className="projects-container">
        <h2 className="section-title">{t.title}</h2>
        <div className="project-tabs">
          {t.categories.map((category, index) => (
            <button
              key={index}
              className={`tab-btn ${activeTab === index ? 'active' : ''}`}
              onClick={() => setActiveTab(index)}
            >
              {category.name}
            </button>
          ))}
        </div>
        <div className="project-content">
          <div className="project-image-wrapper">
            <img
              src={projectImages[activeTab]}
              alt={t.categories[activeTab].name}
              className="project-image"
            />
            <div className="project-overlay">
              <h3>{t.categories[activeTab].name}</h3>
              <p>{t.categories[activeTab].description}</p>
            </div>
          </div>
        </div>
        <div className="project-cards">
          {t.categories.map((category, index) => (
            <div
              key={index}
              className={`project-card ${activeTab === index ? 'active' : ''}`}
              onClick={() => setActiveTab(index)}
            >
              <img src={projectImages[index]} alt={category.name} />
              <div className="card-overlay">
                <h4>{category.name}</h4>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
