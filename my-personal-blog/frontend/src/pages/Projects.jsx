import { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { projectService } from '../services/api';
import './Projects.css';

const Projects = () => {
  const { language, t } = useLanguage();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const data = await projectService.getAll();
        setProjects(data);
      } catch (error) {
        console.error('Error fetching projects:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  const content = {
    title: {
      uz: 'Loyihalarim',
      ru: 'Проекты',
      en: 'Projects',
    },
    loading: {
      uz: 'Yuklanmoqda...',
      ru: 'Загрузка...',
      en: 'Loading...',
    },
    noProjects: {
      uz: 'Hozircha loyihalar qo\'shilmagan.',
      ru: 'Проекты пока не добавлены.',
      en: 'No projects added yet.',
    },
    viewProject: {
      uz: 'Ko\'rish',
      ru: 'Смотреть',
      en: 'View',
    },
    github: {
      uz: 'GitHub',
      ru: 'GitHub',
      en: 'GitHub',
    },
  };

  if (loading) {
    return <div className="loading">{t(content.loading)}</div>;
  }

  return (
    <div className="projects-page">
      <div className="projects-container">
        <h1>{t(content.title)}</h1>
        
        {projects.length > 0 ? (
          <div className="projects-grid">
            {projects.map((project) => (
              <div key={project.id} className="project-card">
                {project.image_url && (
                  <img 
                    src={project.image_url} 
                    alt={project[`title_${language}`] || project.title_uz}
                    className="project-image"
                  />
                )}
                <div className="project-content">
                  <h3>{project[`title_${language}`] || project.title_uz}</h3>
                  <p>
                    {project[`description_${language}`] || project.description_uz || ''}
                  </p>
                  <div className="project-links">
                    {project.project_url && (
                      <a 
                        href={project.project_url} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="btn btn-primary"
                      >
                        {t(content.viewProject)}
                      </a>
                    )}
                    {project.github_url && (
                      <a 
                        href={project.github_url} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="btn btn-secondary"
                      >
                        {t(content.github)}
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="no-projects">{t(content.noProjects)}</p>
        )}
      </div>
    </div>
  );
};

export default Projects;
