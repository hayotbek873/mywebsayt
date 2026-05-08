import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { contactService } from '../services/api';
import './Contact.css';

const Contact = () => {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState({ type: '', message: '' });
  const [loading, setLoading] = useState(false);

  const content = {
    title: {
      uz: 'Bog\'lanish',
      ru: 'Контакты',
      en: 'Contact',
    },
    nameLabel: {
      uz: 'Ismingiz',
      ru: 'Ваше имя',
      en: 'Your Name',
    },
    emailLabel: {
      uz: 'Email manzilingiz',
      ru: 'Ваш Email',
      en: 'Your Email',
    },
    subjectLabel: {
      uz: 'Mavzu',
      ru: 'Тема',
      en: 'Subject',
    },
    messageLabel: {
      uz: 'Xabaringiz',
      ru: 'Ваше сообщение',
      en: 'Your Message',
    },
    sendButton: {
      uz: 'Yuborish',
      ru: 'Отправить',
      en: 'Send',
    },
    successMessage: {
      uz: 'Xabaringiz muvaffaqiyatli yuborildi!',
      ru: 'Ваше сообщение успешно отправлено!',
      en: 'Your message has been sent successfully!',
    },
    errorMessage: {
      uz: 'Xatolik yuz berdi. Iltimos qayta urinib ko\'ring.',
      ru: 'Произошла ошибка. Пожалуйста, попробуйте снова.',
      en: 'An error occurred. Please try again.',
    },
    sending: {
      uz: 'Yuborilmoqda...',
      ru: 'Отправка...',
      en: 'Sending...',
    },
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: '', message: '' });

    try {
      await contactService.sendMessage(formData);
      setStatus({ type: 'success', message: t(content.successMessage) });
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (error) {
      setStatus({ type: 'error', message: t(content.errorMessage) });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="contact-page">
      <div className="contact-container">
        <h1>{t(content.title)}</h1>
        
        <form onSubmit={handleSubmit} className="contact-form">
          <div className="form-group">
            <label htmlFor="name">{t(content.nameLabel)}</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">{t(content.emailLabel)}</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="subject">{t(content.subjectLabel)}</label>
            <input
              type="text"
              id="subject"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="message">{t(content.messageLabel)}</label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              rows="6"
              required
            ></textarea>
          </div>

          {status.message && (
            <div className={`status-message ${status.type}`}>
              {status.message}
            </div>
          )}

          <button type="submit" className="submit-btn" disabled={loading}>
            {loading ? t(content.sending) : t(content.sendButton)}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Contact;
