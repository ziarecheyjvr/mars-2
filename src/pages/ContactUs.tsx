import { useState } from 'react';
import { Send, CheckCircle } from 'lucide-react';
import { SEO } from '../components/SEO';
import './ContactUs.css';

const ContactUs = () => {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', reg: '', message: '' });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you for requesting a quick estimate!');
    setFormData({ name: '', email: '', phone: '', reg: '', message: '' });
  };

  return (
    <div className="contact-page animate-fade-in">
      <SEO 
        title="Contact Us | MATTS AUTO REPAIR SERVICES | Bishops Stortford"
        description="Contact Matts Auto Repair Services today to schedule your repair, MOT test, or vehicle servicing in Bishops Stortford."
      />
      <section className="page-header bg-dark">
        <div className="container text-center">
          <h1 className="page-title text-white" style={{color:'white'}}>Contact Us / Quick Estimate</h1>
          <p className="page-subtitle text-white">Too busy to come in? Want to book your MOT? Fill in the form and we'll come right back to you.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="contact-grid">
            
            {/* Form Section */}
            <div className="estimate-form-container card">
              <h2>Request an Estimate</h2>
              <p className="form-desc">Provide us with your vehicle registration and details of the issue.</p>
              
              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-grid">
                  <div className="form-group">
                    <label className="form-label" htmlFor="name">Name</label>
                    <input type="text" id="name" name="name" className="form-control" value={formData.name} onChange={handleChange} required />
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="phone">Phone</label>
                    <input type="tel" id="phone" name="phone" className="form-control" value={formData.phone} onChange={handleChange} required />
                  </div>
                </div>
                
                <div className="form-grid">
                  <div className="form-group">
                    <label className="form-label" htmlFor="email">Email</label>
                    <input type="email" id="email" name="email" className="form-control" value={formData.email} onChange={handleChange} required />
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="reg">Vehicle Reg</label>
                    <input type="text" id="reg" name="reg" className="form-control" value={formData.reg} onChange={handleChange} required />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="message">Message</label>
                  <textarea id="message" name="message" className="form-control" rows={4} value={formData.message} onChange={handleChange} required></textarea>
                </div>
                
                <div className="form-group">
                  <label className="form-label" htmlFor="image">Image / Upload (Optional)</label>
                  <input type="file" id="image" name="image" className="form-control" />
                </div>

                <button type="submit" className="btn btn-primary w-100">
                  <Send size={18} style={{ marginRight: '8px' }} />
                  Submit Request
                </button>
              </form>
            </div>

            {/* Sidebar info */}
            <div className="contact-sidebar">
              
              <div className="pricing-card card">
                <h3>Pricing Summary</h3>
                <ul className="pricing-list">
                  <li>
                    <span>MOT Test</span>
                    <strong>From £49.50</strong>
                  </li>
                  <li>
                    <span>General Servicing</span>
                    <strong>From £89</strong>
                  </li>
                  <li>
                    <span>Oil & Filter Change</span>
                    <strong>£120 – £150</strong>
                  </li>
                  <li>
                    <span>Wheel Alignment</span>
                    <strong>From £54</strong>
                  </li>
                  <li>
                    <span>Air Conditioning Service</span>
                    <strong>From £54</strong>
                  </li>
                  <li className="pricing-warranty">
                    <span>Battery Replacement</span>
                    <em>Includes 3-year warranty</em>
                  </li>
                  <li className="pricing-warranty">
                    <span>All Repairs</span>
                    <em>Includes 12-month warranty</em>
                  </li>
                </ul>
              </div>

              <div className="trust-card card">
                <h3>Why Choose Us?</h3>
                <ul className="trust-list">
                  <li><CheckCircle size={18} className="trust-icon" /> DVSA-approved Class 4 MOT Test Site</li>
                  <li><CheckCircle size={18} className="trust-icon" /> RMI approved</li>
                  <li><CheckCircle size={18} className="trust-icon" /> 4 technicians with 95+ years combined experience</li>
                  <li><CheckCircle size={18} className="trust-icon" /> 5-star reviews across multiple platforms</li>
                  <li><CheckCircle size={18} className="trust-icon" /> 10 years in business</li>
                  <li><CheckCircle size={18} className="trust-icon" /> FREE MOT retests & collection/delivery</li>
                </ul>
              </div>
              
            </div>

          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactUs;
