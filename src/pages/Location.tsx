import { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';
import { SEO } from '../components/SEO';
import './Location.css';

const Location = () => {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you for contacting us!');
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  return (
    <div className="location-page animate-fade-in">
      <SEO 
        title="Location & Hours | MATTS AUTO REPAIR SERVICES | Bishops Stortford"
        description="Find Matts Auto Repair Services at Bryan Road, Bishops Stortford. Check our opening hours and get directions to our garage."
      />
      <section className="page-header bg-dark">
        <div className="container text-center">
          <h1 className="page-title text-white" style={{color:'white'}}>Location & Contact</h1>
          <p className="page-subtitle text-white">Find us or get in touch for any auto repair inquiries.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="location-container">
            
            <div className="location-details">
              <div className="info-card card">
                <h3>Our Garage</h3>
                <ul className="info-list">
                  <li>
                    <MapPin className="info-icon" />
                    <div>
                      <strong>Address</strong>
                      <p>Matts Auto Repair Services<br/>Bryan Road, Bishop's Stortford,<br/>United Kingdom, CM23 2HR</p>
                    </div>
                  </li>
                  <li>
                    <Phone className="info-icon" />
                    <div>
                      <strong>Phone</strong>
                      <p><a href="tel:01279653494">01279 653494</a></p>
                    </div>
                  </li>
                  <li>
                    <Mail className="info-icon" />
                    <div>
                      <strong>Email</strong>
                      <p><a href="mailto:info@mattsautorepairservices.co.uk">info@mattsautorepairservices.co.uk</a></p>
                    </div>
                  </li>
                </ul>
              </div>

              <div className="info-card card hours-card">
                <h3>Opening Hours</h3>
                <ul className="info-list">
                  <li>
                    <Clock className="info-icon" style={{color: 'var(--primary-red)'}} />
                    <div className="hours-grid-large">
                      <span>Mon – Fri:</span>
                      <span>8:00 am – 5:30 pm</span>
                      <span>Sat – Sun:</span>
                      <span>Closed</span>
                    </div>
                  </li>
                </ul>
              </div>
            </div>

            <div className="contact-form-container card">
              <h3>Send us a Message</h3>
              <p className="form-desc">Fill out the form below and we'll get back to you as soon as possible.</p>
              
              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-group">
                  <label className="form-label" htmlFor="name">Name</label>
                  <input type="text" id="name" name="name" className="form-control" value={formData.name} onChange={handleChange} required />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="email">Email</label>
                  <input type="email" id="email" name="email" className="form-control" value={formData.email} onChange={handleChange} required />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="phone">Phone</label>
                  <input type="tel" id="phone" name="phone" className="form-control" value={formData.phone} onChange={handleChange} required />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="message">Message</label>
                  <textarea id="message" name="message" className="form-control" rows={5} value={formData.message} onChange={handleChange} required></textarea>
                </div>
                <button type="submit" className="btn btn-primary w-100">
                  <Send size={18} style={{ marginRight: '8px' }} />
                  Send Message
                </button>
              </form>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
};

export default Location;
