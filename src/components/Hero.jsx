import { motion } from "framer-motion";
import { useEffect, useRef } from "react";

export default function Hero() {
  const glow1Ref = useRef(null);
  const glow2Ref = useRef(null);

  useEffect(() => {
    const moveGlow = () => {
      if (glow1Ref.current && glow2Ref.current) {
        const time = Date.now() * 0.001;
        const x1 = Math.sin(time * 0.5) * 20;
        const y1 = Math.cos(time * 0.3) * 15;
        const x2 = Math.cos(time * 0.4) * 25;
        const y2 = Math.sin(time * 0.6) * 20;

        glow1Ref.current.style.transform = `translate(${x1}px, ${y1}px)`;
        glow2Ref.current.style.transform = `translate(${x2}px, ${y2}px)`;
      }
      requestAnimationFrame(moveGlow);
    };

    moveGlow();
  }, []);

  return (
    <section className="hero" id="home">
      <div 
        ref={glow1Ref}
        className="glow glow-1" 
        style={{
          position: 'absolute',
          width: '300px',
          height: '300px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, var(--primary), transparent 70%)',
          filter: 'blur(60px)',
          opacity: '0.2',
          zIndex: '-1',
          top: '10%',
          left: '10%'
        }}
      ></div>
      <div 
        ref={glow2Ref}
        className="glow glow-2"
        style={{
          position: 'absolute',
          width: '300px',
          height: '300px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, var(--secondary), transparent 70%)',
          filter: 'blur(60px)',
          opacity: '0.2',
          zIndex: '-1',
          bottom: '10%',
          right: '10%'
        }}
      ></div>
      
      <motion.h1 
        className="fade-in"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        style={{
          fontSize: '3.5rem',
          fontWeight: '800',
          marginBottom: '1.5rem',
          lineHeight: '1.1',
          background: 'linear-gradient(to right, var(--text), var(--accent))',
          WebkitBackgroundClip: 'text',
          backgroundClip: 'text',
          color: 'transparent',
          maxWidth: '900px'
        }}
      >
        Your Ultimate Nightlife Companion
      </motion.h1>
      
      <motion.p 
        className="fade-in delay-1"
        style={{
          fontSize: '1.2rem',
          color: 'var(--text-secondary)',
          marginBottom: '2.5rem',
          maxWidth: '700px'
        }}
      >
        Discover events, find house parties, club with live data, and explore activities around you. NYTECORE connects you to the pulse of your city after dark.
      </motion.p>
      
      <div className="hero-buttons fade-in delay-2">
        <button className="cta-button">
          <i className="fas fa-download"></i> Download Now
        </button>
        <button className="secondary-button">
          <i className="fas fa-play-circle"></i> Watch Demo
        </button>
      </div>
    </section>
  );
}