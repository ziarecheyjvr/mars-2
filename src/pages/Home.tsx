import { Link } from 'react-router-dom';
import { ShieldCheck, Monitor, MapPin, Tag, Lock, CheckCircle } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { SEO } from '../components/SEO';
import './Home.css';

const Home = () => {
  return (
    <div className="home-page animate-fade-in">
      <SEO 
        title="Car Mechanics | MATTS AUTO REPAIR SERVICES | Bishops Stortford"
        description="Matts Auto Repair Services provides reliable car mechanics, competitive pricing, and industry-approved MOT tests in Bishops Stortford town centre."
      />
      
      {/* Hero Section */}
      <section className="hero-section">
        <Reveal className="container hero-text-container text-center">
          <h1 className="hero-title">Matts Auto Repair Services</h1>
          <p className="hero-subtitle">
            A family run local independent garage located in Bishops Stortford town centre. 
            Reliable car mechanics, competitive pricing, and industry-approved MOT tests.
          </p>
          <div className="hero-ctas">
            <Link to="/contact" className="btn btn-primary btn-round btn-lg">Schedule a Repair</Link>
            <a href="https://www.youtube.com/watch?v=OdxWiWrJFag" target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-round btn-lg">Watch Video</a>
          </div>
        </Reveal>
        
        <Reveal delay={200} className="container">
          <div className="hero-image-wrapper">
            <img src="https://lirp.cdn-website.com/cc04cffc/dms3rep/multi/opt/EBF7132D-97C5-4A5D-BA91-D2F3E2EF2BB2-1920w.jpeg" alt="MARS Garage Dashboard" className="hero-image" />
          </div>
        </Reveal>
      </section>

      {/* Why Choose Section (Dark) */}
      <section className="why-choose-section bg-dark">
        <div className="container why-choose-container">
          <Reveal className="why-choose-left">
            <h2>Reliable Mechanics <br /> Start Driving Safely</h2>
            <h3 className="sub-heading">Why Choose MARS?</h3>
          </Reveal>
          <div className="why-choose-right">
            <div className="usp-grid-2x3">
              <Reveal delay={100} className="usp-item">
                <div className="usp-icon-wrap"><ShieldCheck size={20} /></div>
                <h4>Trustworthy</h4>
                <p>As local Bishop's Stortford mechanics our reputation has grown throughout the years.</p>
              </Reveal>
              <Reveal delay={200} className="usp-item">
                <div className="usp-icon-wrap"><Monitor size={20} /></div>
                <h4>Modern Technology</h4>
                <p>Latest equipment to help us get the best and accurate results.</p>
              </Reveal>
              <Reveal delay={300} className="usp-item">
                <div className="usp-icon-wrap"><MapPin size={20} /></div>
                <h4>Local</h4>
                <p>We are a local business that is here to serve the community.</p>
              </Reveal>
              <Reveal delay={400} className="usp-item">
                <div className="usp-icon-wrap"><Tag size={20} /></div>
                <h4>Price Competitive</h4>
                <p>You will not find a better car mechanics in Bishops Stortford for the price.</p>
              </Reveal>
              <Reveal delay={500} className="usp-item">
                <div className="usp-icon-wrap"><Lock size={20} /></div>
                <h4>Secure Location</h4>
                <p>Based just outside the town centre, our car garage site is large and secure.</p>
              </Reveal>
              <Reveal delay={600} className="usp-item">
                <div className="usp-icon-wrap"><CheckCircle size={20} /></div>
                <h4>RMI Approval</h4>
                <p>Retail Motor Industry approved so you know you are in safe hands.</p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section (Light) */}
      <section className="services-section">
        <div className="container services-container">
          <Reveal className="services-left">
            <h2>Effortless Auto Repairs</h2>
            <p className="services-lead">Keep that car healthy. We service all makes and models.</p>
            <p>From general servicing, MOTs, and tyres to complex engine diagnostics, we handle it all with state-of-the-art equipment. Book a slot today and let our master technicians get you back on the road.</p>
            <ul className="services-list">
              <li>• DVSA-approved Class 4 MOT Test Site</li>
              <li>• Air conditioning & Wheel alignment</li>
              <li>• Battery replacements with 3-year warranty</li>
            </ul>
            <Link to="/services" className="btn btn-outline btn-round mt-4">View All Services</Link>
          </Reveal>
          <Reveal delay={200} className="services-right">
            <div className="services-visual">
               <img src="https://lirp.cdn-website.com/cc04cffc/dms3rep/multi/opt/Screenshot+2023-02-07+at+19.39.04-2880w.png" alt="Services Overview" className="services-mockup-img" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Pricing Section (Dark) */}
      <section className="pricing-section bg-dark">
        <div className="container">
          <Reveal className="pricing-header">
            <h2>Pricing</h2>
            <p>Simple. Transparent. Affordable.</p>
          </Reveal>
          
          <div className="pricing-cards">
            {/* MOT Card */}
            <Reveal delay={100} className="pricing-card light-card">
              <h3 style={{color: 'var(--primary-red)'}}>MOT Test</h3>
              <p className="pricing-desc">For safety and environmental standards</p>
              <ul className="pricing-features">
                <li>DVSA-approved class 4</li>
                <li>State-of-the-art test bay</li>
                <li>Waiting slots available</li>
                <li>FREE MOT retests</li>
              </ul>
              <div className="pricing-bottom">
                <p className="price">From £49.50</p>
              </div>
            </Reveal>

            {/* Servicing Card (Highlight) */}
            <Reveal delay={200} className="pricing-card primary-card">
              <h3>General Servicing</h3>
              <p className="pricing-desc">Keep your car performing at its best</p>
              <ul className="pricing-features">
                <li>All makes and models</li>
                <li>Genuine parts used</li>
                <li>Maintains manufacturer warranty</li>
                <li>Oil & Filter Change (£120-150)</li>
              </ul>
              <div className="pricing-bottom">
                <p className="price">From £89</p>
                <Link to="/contact" className="btn btn-light btn-round">Book Service</Link>
              </div>
            </Reveal>

            {/* Repairs Card */}
            <Reveal delay={300} className="pricing-card light-card">
              <h3 style={{color: 'var(--primary-red)'}}>All Repairs</h3>
              <p className="pricing-desc">Comprehensive repair services</p>
              <ul className="pricing-features">
                <li>Exhaust & suspension</li>
                <li>Alternator & cooling system</li>
                <li>Cambelt & clutch</li>
                <li>12-month repair warranty</li>
              </ul>
              <div className="pricing-bottom">
                <p className="price">Estimate</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Testimonial / Core Values Section */}
      <section className="testimonial-section">
        <div className="container">
          <Reveal className="testimonial-header">
            <h2>What our values say</h2>
            <Link to="/about" className="link-arrow">About Us →</Link>
          </Reveal>
          <Reveal delay={200} className="testimonial-content">
            <blockquote>
              "We make sure that every job is checked, double checked... and then checked again before we sign it off. Our Bishops Stortford mechanics are car enthusiasts and it reflects in our work."
            </blockquote>
            <div className="testimonial-author">
              <strong>Management Team</strong>
              <span>Matts Auto Repair Services</span>
            </div>
          </Reveal>
        </div>
      </section>

    </div>
  );
};

export default Home;
