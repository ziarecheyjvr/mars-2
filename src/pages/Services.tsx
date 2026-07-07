import { Link } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import { SEO } from '../components/SEO';
import './Services.css';

const Services = () => {
  return (
    <div className="services-page animate-fade-in">
      <SEO 
        title="Our Services | MATTS AUTO REPAIR SERVICES | Bishops Stortford"
        description="From MOT tests and general servicing to diagnostics and air conditioning, we offer comprehensive auto repair services at MARS."
      />
      <section className="page-header bg-dark">
        <div className="container text-center">
          <h1 className="page-title text-white" style={{color:'white'}}>Our Services</h1>
          <p className="page-subtitle text-white">Comprehensive auto repair services in Bishops Stortford.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="services-grid">
            
            {/* MOT */}
            <div className="service-card card">
              <h2>MOT</h2>
              <p>To ensure that your vehicle meets safety and environmental standards, it is essential to have it undergo an MOT test. This test examines various aspects of your vehicle to ensure it meets the required standards.</p>
              <p>At MARS, we have three highly trained MOT testers who receive yearly training to keep up to date with the latest testing methods. We also recently installed a state-of-the-art one-man test bay to further enhance our testing capabilities. As a DVSA-approved class 4 test site (Test Site Number: 10659), we offer MOT tests starting from just £49.50.</p>
              <p>To make things more convenient for you, we provide waiting slots that can be booked in advance. Our location near the town centre also allows you to go shopping while your test is being carried out. Additionally, we offer FREE MOT retests to ensure that any issues that arise are promptly addressed.</p>
              <Link to="/contact" className="btn btn-outline mt-3">Book your MOT</Link>
            </div>

            {/* General Servicing */}
            <div className="service-card card">
              <h2>General Servicing</h2>
              <p>At M.A.R.S., we pride ourselves on being able to service all makes and models of vehicles. Additionally, we offer servicing options that cater to a variety of needs and budgets, starting from just £89! For oil changes the rate is between £120–£150.</p>
              <p>If your vehicle is still under manufacturer warranty, you can rest assured that we use only genuine parts to ensure your warranty remains valid. To keep your car performing at its best, we recommend servicing it annually, regardless of whether it has reached its mileage limit or not.</p>
              <p>Don't let your car's health suffer — contact us now for a quote and to schedule your next servicing appointment.</p>
            </div>

            {/* All Repairs */}
            <div className="service-card card">
              <h2>All Repairs</h2>
              <p>At our garage, we offer a comprehensive range of repair services to keep your vehicle in top shape. Some of the repairs we offer include exhaust repairs, suspension and steering work, alternator replacements, cooling system repairs, and cambelt and clutch replacements.</p>
              <p>We also provide battery replacements with a 3-year warranty, air conditioning repairs (all of our technicians are qualified to handle the gas), and brake repairs. In addition, we have the expertise to tackle electrical issues, starter motor repairs, non-start and breakdowns.</p>
              <p>To give you peace of mind, all of our repairs come with a 12-month warranty. Contact us today to schedule your repair appointment and keep your vehicle running smoothly.</p>
            </div>

            {/* Tyres */}
            <div className="service-card card">
              <h2>Tyres</h2>
              <p>The contact between your car and the road is vital to ensure your safety on the road, and the tyres are the key components that make this possible. At our garage, we understand the importance of quality tyres and the role they play in keeping you safe. That's why we offer a wide range of tyres in various sizes, types, and brands to suit your budget and preferences.</p>
              <p>Our expert technicians are always on hand to provide professional advice on the best tyres for your vehicle and fit them for you while you wait. We stock and receive deliveries of tyres throughout the day to ensure we always have the right tyres available when you need them.</p>
              <p>As a proud fitter for blackcircles.com, we offer a hassle-free online tyre ordering service, where you can order and pay for your tyres online and have them fitted by us at your convenience. Choose from our budget to premium quality tyres, and drive with confidence knowing you have the best tyres for your vehicle.</p>
            </div>

            {/* Wheel Alignment */}
            <div className="service-card card">
              <h2>Wheel Alignment</h2>
              <p>Wheel alignment is something that is very overlooked. Usual signs that your vehicle is out of alignment include vehicle drifting, or tyres wearing unevenly.</p>
              <p>From just £54 we can check and adjust your wheel alignment. We own a state of the art computerised four-wheel alignment system that will provide you with before and after printouts to show where your vehicle needed adjusting.</p>
            </div>

            {/* Air Conditioning */}
            <div className="service-card card">
              <h2>Air Conditioning</h2>
              <p>Whether it's the warmer months or colder months, your vehicle uses the air conditioning system more than you think.</p>
              <p>Here at MARS we have machines for both the new and old systems. The older system uses a gas called R134a which is the most common. From 2014/2015, a newer, more expensive gas called 1234yf is used. If you're unsure what system you have, please contact us.</p>
              <p>Services start at £54. It is recommended that systems are serviced and re-gassed every two years.</p>
            </div>
            
            {/* Waiting Room */}
            <div className="service-card card">
              <h2>Waiting Room</h2>
              <p>Sit and wait for your car, relax — or if you want you can pop into town as it is only 2 minutes away!</p>
              <img src="https://lirp.cdn-website.com/cc04cffc/dms3rep/multi/opt/WhatsApp+Image+2024-10-21+at+16.57.37-2880w.jpeg" alt="Waiting room with desk, chair and ottoman" className="waiting-room-img mt-3" />
            </div>

            {/* Diagnostics and Other Services */}
            <div className="service-card card diagnostics-card">
              <h2>Diagnostics and Other Services</h2>
              <ul className="diagnostics-list">
                <li><CheckCircle2 size={20} className="check-icon" /> Free collection and delivery service from your home or work</li>
                <li><CheckCircle2 size={20} className="check-icon" /> Recovery</li>
                <li><CheckCircle2 size={20} className="check-icon" /> Used car vehicle check over prior to purchase</li>
                <li><CheckCircle2 size={20} className="check-icon" /> Seasonal checks — free of charge</li>
                <li><CheckCircle2 size={20} className="check-icon" /> AdBlue stocked</li>
              </ul>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
