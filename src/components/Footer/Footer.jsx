import React from 'react';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer__container">
        <div className="footer__top">
          <p className="footer__text">
            © {currentYear} NEWSLEAKS. Независимая платформа для журналистики.
          </p>
          <p className="footer__divider">|</p>
          <p className="footer__text footer__text--small">
            Источник данных: JSONPlaceholder API
          </p>
        </div>
        <div className="footer__disclaimer">
          <p className="footer__text footer__text--disclaimer">
            Эта платформа создана в образовательных целях. Все данные получены из открытого API.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
