import { SEO } from '../components/SEO';
import './AboutUs.css';

const AboutUs = () => {
  return (
    <div className="about-page animate-fade-in">
      <SEO 
        title="About Us | MATTS AUTO REPAIR SERVICES | Bishops Stortford"
        description="Learn about Matts Auto Repair Services, a family-run independent garage in Bishops Stortford providing top-tier mechanic services."
      />
      <section className="page-header bg-dark">
        <div className="container text-center">
          <h1 className="page-title text-white" style={{color:'white'}}>About Us</h1>
          <p className="page-subtitle text-white">Driven by a strong passion for quality service.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="about-content">
            <div className="about-text">
              <h2>Family-Run Independent Garage</h2>
              <p>Matts Auto Repair Services is a family-run independent garage situated in the heart of Bishops Stortford, driven by a strong passion for quality service. Our premises on Bryan Road CM23 2HR have been a staple of the community for the past ten years, building a sterling reputation based on word-of-mouth referrals and loyal customers.</p>
              <p>Our team of four highly skilled technicians possesses over 95 years of combined experience in the motor trade, including those who have attained the prestigious master technician level with Ford and Peugeot, spanning across multiple well-known brands.</p>
              <p>We pride ourselves on being an approved MOT station by the DVSA, making use of cutting-edge testing technology to ensure thorough on-site inspections without the need for external testing. Every vehicle that comes through our doors is treated with the utmost care and respect, as if it were our very own. Our many glowing 5-star customer reviews on numerous platforms serve as a testament to our unwavering commitment to excellence.</p>
              
              <div className="video-cta mt-4" style={{ marginTop: '2rem' }}>
                <a href="https://www.youtube.com/watch?v=OdxWiWrJFag" target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                  WATCH OUR VIDEO
                </a>
              </div>
            </div>

            <div className="about-gallery grid-2x2">
              <img src="https://irp.cdn-website.com/cc04cffc/dms3rep/multi/858B4E6A-73E8-4FD8-A780-C3DC69C362C8.jpeg" alt="Two men working on a car in a garage" className="gallery-img rounded-lg" />
              <img src="https://irp.cdn-website.com/cc04cffc/dms3rep/multi/BC5F381D-C355-46BB-9E46-CFC083053A2C.jpeg" alt="Two men working on a red car in a garage" className="gallery-img rounded-lg" />
              <img src="https://irp.cdn-website.com/cc04cffc/dms3rep/multi/EBF7132D-97C5-4A5D-BA91-D2F3E2EF2BB2.jpeg" alt="A man working on the engine of a car in a garage" className="gallery-img rounded-lg" />
              <img src="https://lirp.cdn-website.com/cc04cffc/dms3rep/multi/opt/WhatsApp+Image+2023-11-23+at+12.01.32+%281%29-2880w.jpeg" alt="A Ford van parked on the side of a road" className="gallery-img rounded-lg" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutUs;
