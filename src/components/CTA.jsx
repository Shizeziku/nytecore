import { motion } from "framer-motion";

export default function CTA() {
  return (
    <motion.section 
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      className="cta-section"
      id="download"
      style={{
        padding: '5rem 5%',
        textAlign: 'center',
        maxWidth: '800px',
        margin: '0 auto',
        position: 'relative'
      }}
    >
      {/* Background decorative elements */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 0.1 }}
        transition={{ duration: 1 }}
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '500px',
          height: '500px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, var(--primary), transparent 70%)',
          filter: 'blur(80px)',
          zIndex: -1
        }}
      />
      
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        style={{
          fontSize: '2.5rem',
          marginBottom: '1.5rem',
          fontWeight: '700',
          background: 'linear-gradient(to right, var(--primary), var(--secondary))',
          WebkitBackgroundClip: 'text',
          backgroundClip: 'text',
          color: 'transparent'
        }}
      >
        Ready to Transform Your Nights?
      </motion.h2>
      
      <motion.p
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        viewport={{ once: true }}
        style={{
          fontSize: '1.1rem',
          color: 'var(--text-secondary)',
          marginBottom: '2.5rem',
          maxWidth: '600px',
          marginLeft: 'auto',
          marginRight: 'auto'
        }}
      >
        Join thousands of users who are already discovering the best nightlife experiences with NYTECORE. Download now and unlock your city's nightlife.
      </motion.p>
      
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ 
          duration: 0.6, 
          delay: 0.4,
          type: "spring",
          damping: 12
        }}
        viewport={{ once: true }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <button className="cta-button" style={{ padding: '1rem 2.5rem', fontSize: '1.1rem' }}>
          <motion.i 
            className="fas fa-download"
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            style={{ marginRight: '0.5rem' }}
          ></motion.i> 
          Download NYTECORE
        </button>
      </motion.div>
    </motion.section>
  );
}