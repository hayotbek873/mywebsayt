import { useLanguage } from '../context/LanguageContext';
import './Home.css';

const Home = () => {
  const { t } = useLanguage();

  const content = {
    welcome: {
      uz: 'Xush kelibsiz!',
      ru: 'Добро пожаловать!',
      en: 'Welcome!',
    },
    subtitle: {
      uz: 'Mening shaxsiy blogim',
      ru: 'Мой личный блог',
      en: 'My personal blog',
    },
    description: {
      uz: 'Bu yerda men o\'z fikrlarim, loyihalarim va tajribalarim bilan bo\'lishaman.',
      ru: 'Здесь я делюсь своими мыслями, проектами и опытом.',
      en: 'Here I share my thoughts, projects, and experiences.',
    },
    exploreBtn: {
      uz: 'Ko\'rish',
      ru: 'Смотреть',
      en: 'Explore',
    },
  };

  return (
    <div className="home">
      <section className="hero">
        <h1>{t(content.welcome)}</h1>
        <h2>{t(content.subtitle)}</h2>
        <p>{t(content.description)}</p>
      </section>
    </div>
  );
};

export default Home;
