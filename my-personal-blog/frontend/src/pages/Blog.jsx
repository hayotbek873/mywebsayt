import { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { postService } from '../services/api';
import { Link } from 'react-router-dom';
import './Blog.css';

const Blog = () => {
  const { language, t } = useLanguage();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const data = await postService.getAll();
        setPosts(data);
      } catch (error) {
        console.error('Error fetching posts:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  const content = {
    title: {
      uz: 'Blog',
      ru: 'Блог',
      en: 'Blog',
    },
    loading: {
      uz: 'Yuklanmoqda...',
      ru: 'Загрузка...',
      en: 'Loading...',
    },
    noPosts: {
      uz: 'Hozircha blog postlar qo\'shilmagan.',
      ru: 'Посты в блоге пока не добавлены.',
      en: 'No blog posts added yet.',
    },
    readMore: {
      uz: 'Davomini o\'qish',
      ru: 'Читать далее',
      en: 'Read more',
    },
  };

  if (loading) {
    return <div className="loading">{t(content.loading)}</div>;
  }

  return (
    <div className="blog-page">
      <div className="blog-container">
        <h1>{t(content.title)}</h1>
        
        {posts.length > 0 ? (
          <div className="blog-grid">
            {posts.map((post) => (
              <article key={post.id} className="blog-card">
                <div className="blog-content">
                  <h2>{post[`title_${language}`] || post.title_uz}</h2>
                  <p className="blog-excerpt">
                    {post[`excerpt_${language}`] || post.excerpt_uz || ''}
                  </p>
                  <Link to={`/blog/${post.id}`} className="read-more">
                    {t(content.readMore)} →
                  </Link>
                </div>
                <div className="blog-meta">
                  <span className="blog-date">
                    {new Date(post.created_at).toLocaleDateString()}
                  </span>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <p className="no-posts">{t(content.noPosts)}</p>
        )}
      </div>
    </div>
  );
};

export default Blog;
