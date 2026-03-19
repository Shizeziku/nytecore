import { motion } from "framer-motion";

export default function About() {
  // Animation variants
  const textVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: { 
      opacity: 1, 
      x: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  const visualVariants = {
    hidden: { opacity: 0, x: 50, scale: 0.8 },
    visible: { 
      opacity: 1, 
      x: 0,
      scale: 1,
      transition: {
        duration: 0.8,
        ease: "easeOut",
        delay: 0.2
      }
    }
  };

  const floatingElementVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: 0.5 + i * 0.2,
        duration: 0.6,
        ease: "easeOut"
      }
    })
  };

  return (
    <motion.section 
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      className="about"
      id="about"
      style={{
        padding: '5rem 5%',
        maxWidth: '1400px',
        margin: '0 auto',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      {/* Background decorative elements */}
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        whileInView={{ opacity: 0.1, scale: 1 }}
        transition={{ duration: 1 }}
        style={{
          position: 'absolute',
          bottom: '10%',
          left: '0',
          width: '400px',
          height: '400px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, var(--secondary), transparent 70%)',
          filter: 'blur(80px)',
          zIndex: -1
        }}
      />
      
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
        About NYTECORE
      </motion.h2>
      
      <div className="about-content" style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '4rem',
        alignItems: 'center'
      }}>
        <motion.div 
          variants={textVariants}
          className="about-text"
        >
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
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
            Redefining Nightlife Experience
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', marginBottom: '1.5rem', lineHeight: '1.7' }}
          >
            NYTECORE was born from a simple idea: nightlife should be seamless, social, and tailored to you. We've created a comprehensive platform that connects you with the entire spectrum of after-dark activities in your city.
          </motion.p>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', marginBottom: '1.5rem', lineHeight: '1.7' }}
          >
            Our mission is to transform how people discover and experience nightlife. Whether you're looking for exclusive club events, spontaneous house parties, or unique local activities, NYTECORE gives you the tools to find exactly what you're looking for—or create it yourself.
          </motion.p>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', marginBottom: '1.5rem', lineHeight: '1.7' }}
          >
            With real-time data, intelligent recommendations, and a vibrant community, we're building more than an app. We're creating a movement that brings people together and makes every night an adventure worth remembering.
          </motion.p>
          
          <motion.button 
            className="cta-button"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.7, type: "spring" }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            style={{ marginTop: '1rem' }}
          >
            Learn More
          </motion.button>
        </motion.div>
        
        <motion.div 
          variants={visualVariants}
          className="about-visual"
          style={{
            position: 'relative',
            height: '400px',
            borderRadius: '20px',
            overflow: 'hidden',
            background: 'linear-gradient(45deg, var(--primary), var(--secondary), var(--accent))',
            opacity: '0.9',
            boxShadow: '0 20px 40px rgba(0,0,0,0.3)'
          }}
        >
          <div className="floating-elements">
            {[
              { icon: "fa-users", text: "Live Events", top: "10%", left: "10%", delay: 0 },
              { icon: "fa-music", text: "Party Finder", top: "50%", right: "15%", delay: 1 },
              { icon: "fa-chart-bar", text: "Real-time Data", bottom: "15%", left: "20%", delay: 2 }
            ].map((element, i) => (
              <motion.div
                key={i}
                custom={i}
                variants={floatingElementVariants}
                initial="hidden"
                whileInView="visible"
                className={`floating-element element-${i+1}`}
                animate={{
                  y: [0, -20, 0],
                  rotate: [0, 5, 0]
                }}
                transition={{
                  y: {
                    duration: 6 + i,
                    repeat: Infinity,
                    ease: "easeInOut"
                  },
                  rotate: {
                    duration: 8 + i,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }
                }}
                style={{
                  position: 'absolute',
                  background: 'rgba(255, 255, 255, 0.1)',
                  backdropFilter: 'blur(5px)',
                  borderRadius: '10px',
                  padding: '1rem',
                  boxShadow: '0 5px 15px rgba(0, 0, 0, 0.2)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  ...element,
                  width: element.icon === "fa-music" ? '140px' : element.icon === "fa-users" ? '120px' : '100px',
                  height: element.icon === "fa-music" ? '140px' : element.icon === "fa-users" ? '120px' : '100px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  textAlign: 'center'
                }}
              >
                <i className={`fas ${element.icon}`} style={{ fontSize: '2rem', marginBottom: '0.5rem' }}></i>
                <div>{element.text}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
}