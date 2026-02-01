import { motion } from "framer-motion";
import { fadeUp, stagger } from "../lib/motion";

export default function About() {
  return (
    <motion.section 
      variants={stagger}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="about"
      id="about"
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
        About NYTECORE
      </motion.h2>
      
      <div className="about-content">
        <motion.div 
          variants={fadeUp}
          className="about-text fade-in"
        >
          <h2 style={{
            fontSize: '2.5rem',
            marginBottom: '1.5rem',
            fontWeight: '700',
            background: 'linear-gradient(to right, var(--primary), var(--secondary))',
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
            color: 'transparent'
          }}>
            Redefining Nightlife Experience
          </h2>
          <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', marginBottom: '1.5rem', lineHeight: '1.7' }}>
            NYTECORE was born from a simple idea: nightlife should be seamless, social, and tailored to you. We've created a comprehensive platform that connects you with the entire spectrum of after-dark activities in your city.
          </p>
          <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', marginBottom: '1.5rem', lineHeight: '1.7' }}>
            Our mission is to transform how people discover and experience nightlife. Whether you're looking for exclusive club events, spontaneous house parties, or unique local activities, NYTECORE gives you the tools to find exactly what you're looking for—or create it yourself.
          </p>
          <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', marginBottom: '1.5rem', lineHeight: '1.7' }}>
            With real-time data, intelligent recommendations, and a vibrant community, we're building more than an app. We're creating a movement that brings people together and makes every night an adventure worth remembering.
          </p>
          <button className="cta-button" style={{ marginTop: '1rem' }}>
            Learn More
          </button>
        </motion.div>
        
        <motion.div 
          variants={fadeUp}
          className="about-visual fade-in delay-1"
          style={{
            position: 'relative',
            height: '400px',
            borderRadius: '20px',
            overflow: 'hidden',
            background: 'linear-gradient(45deg, var(--primary), var(--secondary), var(--accent))',
            opacity: '0.9'
          }}
        >
          <div className="floating-elements">
            <div className="floating-element element-1" style={{
              position: 'absolute',
              background: 'rgba(255, 255, 255, 0.1)',
              backdropFilter: 'blur(5px)',
              borderRadius: '10px',
              padding: '1rem',
              boxShadow: '0 5px 15px rgba(0, 0, 0, 0.2)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              top: '10%',
              left: '10%',
              width: '120px',
              height: '120px',
              animation: 'float 6s ease-in-out infinite'
            }}>
              <i className="fas fa-users" style={{ fontSize: '2rem', marginBottom: '0.5rem' }}></i>
              <div>Live Events</div>
            </div>
            <div className="floating-element element-2" style={{
              position: 'absolute',
              background: 'rgba(255, 255, 255, 0.1)',
              backdropFilter: 'blur(5px)',
              borderRadius: '10px',
              padding: '1rem',
              boxShadow: '0 5px 15px rgba(0, 0, 0, 0.2)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              top: '50%',
              right: '15%',
              width: '140px',
              height: '140px',
              animation: 'float 8s ease-in-out infinite 1s'
            }}>
              <i className="fas fa-music" style={{ fontSize: '2rem', marginBottom: '0.5rem' }}></i>
              <div>Party Finder</div>
            </div>
            <div className="floating-element element-3" style={{
              position: 'absolute',
              background: 'rgba(255, 255, 255, 0.1)',
              backdropFilter: 'blur(5px)',
              borderRadius: '10px',
              padding: '1rem',
              boxShadow: '0 5px 15px rgba(0, 0, 0, 0.2)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              bottom: '15%',
              left: '20%',
              width: '100px',
              height: '100px',
              animation: 'float 7s ease-in-out infinite 0.5s'
            }}>
              <i className="fas fa-chart-bar" style={{ fontSize: '2rem', marginBottom: '0.5rem' }}></i>
              <div>Real-time Data</div>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
}