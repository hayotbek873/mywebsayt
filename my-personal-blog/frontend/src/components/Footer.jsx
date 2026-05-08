import { useLanguage } from '../context/LanguageContext';
import './Footer.css';

const Footer = () => {
  const { t } = useLanguage();

  const copyright = {
    uz: '© 2024 Barcha huquqlar himoyalangan.',
    ru: '© 2024 Все права защищены.',
    en: '© 2024 All rights reserved.',
  };

  return (
    <footer className="footer">
      <div className="footer-container">
        <p>{t(copyright)}</p>
      </div>
    </footer>
  );
};

export default Footer;
