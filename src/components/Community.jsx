import { motion } from "framer-motion";
import { fadeUp, stagger } from "../lib/motion";

export default function Community() {
  const benefits = [
    "Get instant notifications about events & parties",
    "Connect with hosts and fellow party-goers",
    "Receive exclusive discounts and early access",
    "Share experiences and get recommendations",
    "Stay updated with the latest nightlife trends"
  ];

  return (
    <motion.section 
      variants={stagger}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="community"
      id="community"
    >
      <motion.h2 
        variants={fadeUp}
        className="section-title fade-in"
        style={{
          textAlign: 'center',
          fontSize: '2.5rem',
          fontWeight: '700',
          marginBottom: '3rem',
          background: 'linear-gradient(to right, var(--primary), var(--secondary))',
          WebkitBackgroundClip: 'text',
          backgroundClip: 'text',
          color: 'transparent'
        }}
      >
        Join Our Community
      </motion.h2>
      
      <motion.div 
        variants={fadeUp}
        className="community-content fade-in"
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '4rem',
          background: 'var(--card-bg)',
          borderRadius: '20px',
          padding: '3rem',
          border: '1px solid rgba(108, 78, 244, 0.1)',
          backdropFilter: 'blur(10px)',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '5px', background: 'linear-gradient(to right, var(--whatsapp-green), #128C7E)' }}></div>
        
        <div className="community-text">
          <h2 style={{
            fontSize: '2.2rem',
            marginBottom: '1.5rem',
            fontWeight: '700',
            background: 'linear-gradient(to right, var(--whatsapp-green), #128C7E)',
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
            color: 'transparent'
          }}>
            Connect with Fellow Nightlife Enthusiasts
          </h2>
          <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', marginBottom: '1.5rem', lineHeight: '1.7' }}>
            Join our exclusive WhatsApp community to get real-time updates, early access to events, and connect with like-minded people in your city.
          </p>
          
          <ul className="community-benefits" style={{ margin: '1.5rem 0' }}>
            {benefits.map((benefit, index) => (
              <li key={index} style={{ color: 'var(--text-secondary)', marginBottom: '0.8rem', display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                <i className="fas fa-check-circle" style={{ color: 'var(--whatsapp-green)' }}></i> {benefit}
              </li>
            ))}
          </ul>
          
          <button className="whatsapp-button" id="joinWhatsApp">
            <i className="fab fa-whatsapp"></i> Join WhatsApp Community
          </button>
          
          <p style={{ marginTop: '1rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
            Scan the QR code or click the button to join our growing community of 5000+ members across India.
          </p>
        </div>
        
        <div className="community-visual">
          <div className="whatsapp-icon">
            <i className="fab fa-whatsapp" style={{ fontSize: '8rem', color: 'var(--whatsapp-green)', filter: 'drop-shadow(0 5px 15px rgba(37, 211, 102, 0.3))', marginBottom: '1rem' }}></i>
          </div>
          <div className="qr-code" style={{
            width: '180px',
            height: '180px',
            background: 'white',
            margin: '0 auto',
            borderRadius: '10px',
            padding: '10px',
            boxShadow: '0 5px 15px rgba(0, 0, 0, 0.2)'
          }}>
            <div className="qr-placeholder" style={{
              width: '100%',
              height: '100%',
              background: 'linear-gradient(45deg, #f0f0f0, #ffffff)',
              borderRadius: '5px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#333',
              fontWeight: '600'
            }}>
              <i className="fas fa-qrcode" style={{ fontSize: '3rem', marginBottom: '1rem', color: '#25D366' }}></i>
              <div>Scan to Join</div>
              <div style={{ fontSize: '0.8rem', marginTop: '0.5rem' }}>NYTECORE Community</div>
            </div>
          </div>
          <p style={{ marginTop: '1rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            Available for Mumbai, Delhi, Bangalore, Hyderabad & more
          </p>
        </div>
      </motion.div>
    </motion.section>
  );
}