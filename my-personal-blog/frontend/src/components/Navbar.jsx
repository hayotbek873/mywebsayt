import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import './Navbar.css';

const Navbar = () => {
  const { language, changeLanguage, t } = useLanguage();

  const navItems = {
    home: { uz: 'Bosh sahifa', ru: 'Главная', en: 'Home' },
    about: { uz: 'Men haqimda', ru: 'Обо мне', en: 'About' },
    skills: { uz: 'Ko\'nikmalar', ru: 'Навыки', en: 'Skills' },
    projects: { uz: 'Loyihalarim', ru: 'Проекты', en: 'Projects' },
    blog: { uz: 'Blog', ru: 'Блог', en: 'Blog' },
    contact: { uz: 'Bog\'lanish', ru: 'Контакты', en: 'Contact' },
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          Personal Blog
        </Link>
        
        <ul className="nav-menu">
          <li className="nav-item">
            <Link to="/" className="nav-link">{t(navItems.home)}</Link>
          </li>
          <li className="nav-item">
            <Link to="/about" className="nav-link">{t(navItems.about)}</Link>
          </li>
          <li className="nav-item">
            <Link to="/skills" className="nav-link">{t(navItems.skills)}</Link>
          </li>
          <li className="nav-item">
            <Link to="/projects" className="nav-link">{t(navItems.projects)}</Link>
          </li>
          <li className="nav-item">
            <Link to="/blog" className="nav-link">{t(navItems.blog)}</Link>
          </li>
          <li className="nav-item">
            <Link to="/contact" className="nav-link">{t(navItems.contact)}</Link>
          </li>
        </ul>

        <div className="language-selector">
          <button 
            className={language === 'uz' ? 'active' : ''} 
            onClick={() => changeLanguage('uz')}
          >
            UZ
          </button>
          <button 
            className={language === 'ru' ? 'active' : ''} 
            onClick={() => changeLanguage('ru')}
          >
            RU
          </button>
          <button 
            className={language === 'en' ? 'active' : ''} 
            onClick={() => changeLanguage('en')}
          >
            EN
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
