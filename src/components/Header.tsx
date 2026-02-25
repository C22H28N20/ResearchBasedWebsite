import React from 'react';
import './Header.css';

interface HeaderProps {
  onNavClick: (page: string) => void;
  activePage: string;
}

const Header: React.FC<HeaderProps> = ({ onNavClick, activePage }) => {
  const navItems = ['Home', 'Coverage', 'Usage', 'Sources'];

  return (
    <header className="header">
      <div className="header-content">
        <h1 className="logo">MITRE ATT&CK Research</h1>
        <nav className="navbar">
          {navItems.map((item) => (
            <button
              key={item}
              className={`nav-button ${activePage === item ? 'active' : ''}`}
              onClick={() => onNavClick(item)}
            >
              {item}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
};

export default Header;
