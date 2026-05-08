import { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { aboutService } from '../services/api';
import './About.css';

const About = () => {
  const { t } = useLanguage();
  const [about, setAbout] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAbout = async () => {
      try {
        const data = await aboutService.get();
        setAbout(data);
      } catch (error) {
        console.error('Error fetching about:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchAbout();
  }, []);

  if (loading) {
    return <div className="loading">Yuklanmoqda...</div>;
  }

  const content = {
    title: {
      uz: 'Men haqimda',
      ru: 'Обо мне',
      en: 'About Me',
    },
    defaultBio: {
      uz: 'Men haqimda ma\'lumot tez orada qo\'shiladi.',
      ru: 'Информация обо мне будет добавлена в ближайшее время.',
      en: 'Information about me will be added soon.',
    },
  };

  return (
    <div className="about-page">
      <div className="about-container">
        <h1>{t(content.title)}</h1>
        
        {about ? (
          <div className="about-content">
            <div className="about-info">
              <h2>
                {about[`name_${useLanguage().language}`] || about.name_uz || 'Name'}
              </h2>
              <p>
                {about[`bio_${useLanguage().language}`] || about.bio_uz || t(content.defaultBio)}
              </p>
              
              {about.email && (
                <div className="contact-info">
                  <strong>Email:</strong> {about.email}
                </div>
              )}
              
              {about.phone && (
                <div className="contact-info">
                  <strong>Phone:</strong> {about.phone}
                </div>
              )}
            </div>
          </div>
        ) : (
          <p>{t(content.defaultBio)}</p>
        )}
      </div>
    </div>
  );
};

export default About;
