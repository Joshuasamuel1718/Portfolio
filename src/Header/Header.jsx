import './Header.css';
import { useState, useEffect } from 'react';
import resume from "./Joshua_Samuel_T_SDE_.pdf";

function Header() {
  const [active, setActive] = useState('home');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = ['home', 'about', 'skills', 'projects', 'contact'];

  return (
    <header className={`header ${scrolled ? 'scrolled' : ''}`}>
      <div className="header-container">
        <div className="header-logo">
          <div className="logo-badge">JS</div>
          <span className="logo-name">Joshua Samuel</span>
        </div>

        <nav className="header-nav">
          <ul>
            {navItems.map((item) => (
              <li key={item}>
                <a
                  href={`#${item}`}
                  className={active === item ? 'active' : ''}
                  onClick={() => setActive(item)}
                >
                  {item.charAt(0).toUpperCase() + item.slice(1)}
                </a>
              </li>
            ))}
          </ul>
        </nav>

     <a
  href={resume}
  target="_blank"
  rel="noopener noreferrer"
  className="resume-btn"
>
    <svg
    xmlns="http://www.w3.org/2000/svg"
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
    <polyline points="7 10 12 15 17 10"/>
    <line x1="12" y1="15" x2="12" y2="3"/>
  </svg>
  Resume
</a>
      </div>
    </header>
  );
}

export default Header;