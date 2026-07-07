import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import './Footer.css';

const FacebookIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
  </svg>
);

const InstagramIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>
);

const Footer = () => {
  return (
    <footer className="footer bg-dark">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col">
            <h3 className="footer-title">MARS</h3>
            <p className="footer-desc">Matts Auto Repair Services is your trusted local independent garage located in the heart of Bishops Stortford.</p>
            <div className="social-links">
              <a href="https://facebook.com/MattsAutoRepairServices" target="_blank" rel="noopener noreferrer" className="social-icon">
                <FacebookIcon />
              </a>
              <a href="https://instagram.com/mars_mattsautorepairservices" target="_blank" rel="noopener noreferrer" className="social-icon">
                <InstagramIcon />
              </a>
            </div>
          </div>

          <div className="footer-col">
            <h3 className="footer-title">Contact Us</h3>
            <ul className="footer-contact">
              <li>
                <MapPin size={18} className="contact-icon" />
                <span>Bryan Road, Bishops Stortford, CM23 2HR</span>
              </li>
              <li>
                <Phone size={18} className="contact-icon" />
                <a href="tel:01279653494">01279 653494</a>
              </li>
              <li>
                <Mail size={18} className="contact-icon" />
                <a href="mailto:info@mattsautorepairservices.co.uk">info@mattsautorepairservices.co.uk</a>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h3 className="footer-title">Opening Hours</h3>
            <ul className="footer-hours">
              <li>
                <Clock size={18} className="contact-icon" />
                <div className="hours-grid">
                  <span>Mon – Fri:</span>
                  <span>8:00 am – 5:30 pm</span>
                  <span>Sat – Sun:</span>
                  <span>Closed</span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Matts Auto Repair Services. All Rights Reserved.</p>
          <p className="powered-by">Powered by Worldie.ai</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
