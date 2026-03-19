import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const heroImages = [
  {
    url: "https://images.unsplash.com/photo-1566737236500-c8ac43014a67?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
    alt: "Nightclub DJ"
  },
  {
    url: "https://images.unsplash.com/photo-1571266028316-046e911c7c8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
    alt: "House Party"
  },
  {
    url: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
    alt: "Concert Crowd"
  },
  {
    url: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
    alt: "Rooftop Bar"
  }
];

export default function Hero() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const glow1Ref = useRef(null);
  const glow2Ref = useRef(null);

  // Auto-sliding carousel
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % heroImages.length);
    }, 4000); // Change image every 4 seconds

    return () => clearInterval(interval);
  }, []);

  // Glow animation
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
      {/* Animated Background Glows */}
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
      
      <div className="hero-content" style={{ display: 'flex', alignItems: 'center', gap: '4rem' }}>
        <div className="hero-text" style={{ flex: 1 }}>
          <motion.h1 
            className="fade-in"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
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
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            style={{
              fontSize: '1.2rem',
              color: 'var(--text-secondary)',
              marginBottom: '2.5rem',
              maxWidth: '700px'
            }}
          >
            Discover events, find house parties, club with live data, and explore activities around you. NYTECORE connects you to the pulse of your city after dark.
          </motion.p>
          
          <motion.div 
            className="hero-buttons fade-in delay-2"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <button className="cta-button">
              <i className="fas fa-download"></i> Download Now
            </button>
            <button className="secondary-button">
              <i className="fas fa-play-circle"></i> Watch Demo
            </button>
          </motion.div>
        </div>
        
        {/* Auto-sliding Carousel */}
        <motion.div 
          className="hero-carousel"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          style={{
            flex: 1,
            position: 'relative',
            height: '500px',
            borderRadius: '20px',
            overflow: 'hidden',
            boxShadow: '0 20px 40px rgba(0, 0, 0, 0.4)',
            border: '1px solid rgba(108, 78, 244, 0.3)'
          }}
        >
          {heroImages.map((image, index) => (
            <motion.div
              key={index}
              className="carousel-image"
              initial={{ opacity: 0 }}
              animate={{ 
                opacity: currentImageIndex === index ? 1 : 0,
                scale: currentImageIndex === index ? 1 : 1.1
              }}
              transition={{ duration: 0.8 }}
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                backgroundImage: `url(${image.url})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                zIndex: currentImageIndex === index ? 1 : 0
              }}
            >
              <div style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                right: 0,
                padding: '2rem',
                background: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)',
                color: 'white'
              }}>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>{image.alt}</h3>
                <p style={{ opacity: 0.8 }}>Experience the nightlife like never before</p>
              </div>
            </motion.div>
          ))}
          
          {/* Carousel Indicators */}
          <div style={{
            position: 'absolute',
            bottom: '20px',
            left: '50%',
            transform: 'translateX(-50%)',
            display: 'flex',
            gap: '10px',
            zIndex: 2
          }}>
            {heroImages.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentImageIndex(index)}
                style={{
                  width: '12px',
                  height: '12px',
                  borderRadius: '50%',
                  border: 'none',
                  background: currentImageIndex === index ? 'var(--accent)' : 'rgba(255,255,255,0.5)',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease'
                }}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}