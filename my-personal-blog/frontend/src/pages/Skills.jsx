import { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { skillService } from '../services/api';
import './Skills.css';

const Skills = () => {
  const { language, t } = useLanguage();
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSkills = async () => {
      try {
        const data = await skillService.getAll();
        setSkills(data);
      } catch (error) {
        console.error('Error fetching skills:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchSkills();
  }, []);

  const content = {
    title: {
      uz: 'Ko\'nikmalar',
      ru: 'Навыки',
      en: 'Skills',
    },
    loading: {
      uz: 'Yuklanmoqda...',
      ru: 'Загрузка...',
      en: 'Loading...',
    },
    noSkills: {
      uz: 'Hozircha ko\'nikmalar qo\'shilmagan.',
      ru: 'Навыки пока не добавлены.',
      en: 'No skills added yet.',
    },
  };

  if (loading) {
    return <div className="loading">{t(content.loading)}</div>;
  }

  return (
    <div className="skills-page">
      <div className="skills-container">
        <h1>{t(content.title)}</h1>
        
        {skills.length > 0 ? (
          <div className="skills-grid">
            {skills.map((skill) => (
              <div key={skill.id} className="skill-card">
                <div className="skill-header">
                  <h3>{skill[`name_${language}`] || skill.name_uz}</h3>
                  <span className="skill-level">{skill.level}%</span>
                </div>
                <div className="skill-bar">
                  <div 
                    className="skill-progress" 
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>
                {skill.category && (
                  <span className="skill-category">{skill.category}</span>
                )}
              </div>
            ))}
          </div>
        ) : (
          <p className="no-skills">{t(content.noSkills)}</p>
        )}
      </div>
    </div>
  );
};

export default Skills;
