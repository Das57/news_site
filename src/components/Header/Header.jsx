import React from 'react';
import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="header__container">
        <div className="header__top">
          <h1 className="header__title">NEWSLEAKS</h1>
          <p className="header__badge">Независимая журналистика</p>
        </div>
        <div className="header__divider"></div>
        <p className="header__subtitle">Раскрытие правды. Свобода информации. Прозрачность.</p>
      </div>
    </header>
  );
};

export default Header;
