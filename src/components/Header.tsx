import { Link, useLocation } from 'react-router-dom';
import './Header.css';

const Header = () => {
  const location = useLocation();

  return (
    <header className="header">
      <div className="container header-container">
        <div className="logo">
          <Link to="/">
            <img src="https://irp.cdn-website.com/cc04cffc/dms3rep/multi/MARS+LOGO.png" alt="MARS Logo" style={{ height: '40px' }} />
          </Link>
        </div>

        <nav className="main-nav">
          <ul>
            <li>
              <Link to="/" className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}>Home</Link>
            </li>
            <li>
              <Link to="/about" className={`nav-link ${location.pathname === '/about' ? 'active' : ''}`}>About</Link>
            </li>
            <li>
              <Link to="/services" className={`nav-link ${location.pathname === '/services' ? 'active' : ''}`}>Services</Link>
            </li>
            <li>
              <Link to="/location" className={`nav-link ${location.pathname === '/location' ? 'active' : ''}`}>Location</Link>
            </li>
            <li>
              <Link to="/contact" className={`nav-link ${location.pathname === '/contact' ? 'active' : ''}`}>Contact</Link>
            </li>
          </ul>
        </nav>

        <div className="header-ctas">
          <a href="tel:01279653494" className="btn btn-text">Call Us</a>
          <Link to="/contact" className="btn btn-primary btn-round">Schedule</Link>
        </div>
      </div>
    </header>
  );
};

export default Header;
