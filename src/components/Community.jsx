import { motion } from "framer-motion";

export default function Community() {
  const benefits = [
    "Get instant notifications about events & parties",
    "Connect with hosts and fellow party-goers",
    "Receive exclusive discounts and early access",
    "Share experiences and get recommendations",
    "Stay updated with the latest nightlife trends"
  ];

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    }
  };

  const qrVariants = {
    hidden: { opacity: 0, scale: 0.5, rotate: -10 },
    visible: {
      opacity: 1,
      scale: 1,
      rotate: 0,
      transition: {
        type: "spring",
        damping: 12,
        stiffness: 100,
        delay: 0.5
      }
    },
    hover: {
      scale: 1.05,
      rotate: 2,
      boxShadow: '0 20px 40px rgba(37, 211, 102, 0.4)',
      transition: {
        type: "spring",
        stiffness: 300
      }
    }
  };

  return (
    <motion.section 
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      className="community"
      id="community"
      style={{
        padding: '5rem 5%',
        maxWidth: '1400px',
        margin: '0 auto'
      }}
    >
      <motion.h2 
        variants={{
          hidden: { opacity: 0, y: -30 },
          visible: { opacity: 1, y: 0 }
        }}
        transition={{ duration: 0.6 }}
        className="section-title"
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
        variants={containerVariants}
        className="community-content"
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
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
        {/* Animated gradient line */}
        <motion.div 
          initial={{ x: '-100%' }}
          whileInView={{ x: '100%' }}
          transition={{ duration: 1.5, delay: 0.5 }}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '5px',
            background: 'linear-gradient(to right, var(--whatsapp-green), #128C7E)',
          }}
        />
        
        <div className="community-text">
          <motion.h2 
            variants={itemVariants}
            style={{
              fontSize: '2.2rem',
              marginBottom: '1.5rem',
              fontWeight: '700',
              background: 'linear-gradient(to right, var(--whatsapp-green), #128C7E)',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              color: 'transparent'
            }}
          >
            Connect with Fellow Nightlife Enthusiasts
          </motion.h2>
          
          <motion.p 
            variants={itemVariants}
            style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', marginBottom: '1.5rem', lineHeight: '1.7' }}
          >
            Join our exclusive WhatsApp community to get real-time updates, early access to events, and connect with like-minded people in your city.
          </motion.p>
          
          <motion.ul 
            variants={containerVariants}
            className="community-benefits"
            style={{ margin: '1.5rem 0' }}
          >
            {benefits.map((benefit, index) => (
              <motion.li 
                key={index}
                variants={itemVariants}
                whileHover={{ x: 10, color: 'var(--whatsapp-green)' }}
                style={{ 
                  color: 'var(--text-secondary)', 
                  marginBottom: '0.8rem', 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '0.8rem',
                  transition: 'all 0.3s ease',
                  cursor: 'default'
                }}
              >
                <motion.i 
                  className="fas fa-check-circle"
                  whileHover={{ scale: 1.2, rotate: 360 }}
                  transition={{ duration: 0.3 }}
                  style={{ color: 'var(--whatsapp-green)' }}
                /> 
                {benefit}
              </motion.li>
            ))}
          </motion.ul>
          
          <motion.button 
            className="whatsapp-button"
            id="joinWhatsApp"
            variants={itemVariants}
            whileHover={{ 
              scale: 1.05,
              boxShadow: '0 10px 30px rgba(37, 211, 102, 0.5)'
            }}
            whileTap={{ scale: 0.95 }}
            style={{
              background: 'linear-gradient(to right, var(--whatsapp-green), #128C7E)',
              color: 'white',
              border: 'none',
              padding: '1rem 2rem',
              borderRadius: '50px',
              fontWeight: '600',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.8rem',
              marginTop: '1.5rem',
              position: 'relative',
              overflow: 'hidden'
            }}
          >
            <i className="fab fa-whatsapp"></i> Join WhatsApp Community
          </motion.button>
          
          <motion.p 
            variants={itemVariants}
            style={{ marginTop: '1rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}
          >
            Scan the QR code or click the button to join our growing community of 5000+ members across India.
          </motion.p>
        </div>
        
        <div className="community-visual" style={{ textAlign: 'center' }}>
          <motion.div 
            className="whatsapp-icon"
            animate={{
              scale: [1, 1.1, 1],
              rotate: [0, 5, -5, 0]
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            <i className="fab fa-whatsapp" style={{ fontSize: '8rem', color: 'var(--whatsapp-green)', filter: 'drop-shadow(0 5px 15px rgba(37, 211, 102, 0.3))', marginBottom: '1rem' }}></i>
          </motion.div>
          
          <motion.div 
            className="qr-code"
            variants={qrVariants}
            whileHover="hover"
            style={{
              width: '180px',
              height: '180px',
              background: 'white',
              margin: '0 auto',
              borderRadius: '10px',
              padding: '10px',
              boxShadow: '0 5px 15px rgba(0, 0, 0, 0.2)',
              cursor: 'pointer'
            }}
          >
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
              <motion.i 
                className="fas fa-qrcode" 
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                style={{ fontSize: '3rem', marginBottom: '1rem', color: '#25D366' }}
              />
              <div>Scan to Join</div>
              <div style={{ fontSize: '0.8rem', marginTop: '0.5rem' }}>NYTECORE Community</div>
            </div>
          </motion.div>
          
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            style={{ marginTop: '1rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}
          >
            Available for Mumbai, Delhi, Bangalore, Hyderabad & more
          </motion.p>
        </div>
      </motion.div>
    </motion.section>
  );
}