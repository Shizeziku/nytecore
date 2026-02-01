import { motion } from "framer-motion";
import { fadeUp } from "../lib/motion";

export default function CTA() {
  return (
    <motion.section 
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="cta-section"
      id="download"
      style={{
        padding: '5rem 5%',
        textAlign: 'center',
        maxWidth: '800px',
        margin: '0 auto'
      }}
    >
      <h2 className="fade-in" style={{
        fontSize: '2.5rem',
        marginBottom: '1.5rem',
        fontWeight: '700',
        background: 'linear-gradient(to right, var(--primary), var(--secondary))',
        WebkitBackgroundClip: 'text',
        backgroundClip: 'text',
        color: 'transparent'
      }}>
        Ready to Transform Your Nights?
      </h2>
      
      <p className="fade-in delay-1" style={{
        fontSize: '1.1rem',
        color: 'var(--text-secondary)',
        marginBottom: '2.5rem',
        maxWidth: '600px',
        marginLeft: 'auto',
        marginRight: 'auto'
      }}>
        Join thousands of users who are already discovering the best nightlife experiences with NYTECORE. Download now and unlock your city's nightlife.
      </p>
      
      <div className="fade-in delay-2">
        <button className="cta-button" style={{ padding: '1rem 2.5rem', fontSize: '1.1rem' }}>
          <i className="fas fa-download"></i> Download NYTECORE
        </button>
      </div>
    </motion.section>
  );
}