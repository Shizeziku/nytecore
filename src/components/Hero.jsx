import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const heroVideos = [
  {
    src: "/Own The Night Now.mp4", // Video file should be in public folder, use forward slash
    title: "Nightlife Experience",
    description: "Immerse yourself in the ultimate nightlife adventure"
  }
];

export default function Hero() {
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0);
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);
  const videoRef = useRef(null);
  const glow1Ref = useRef(null);
  const glow2Ref = useRef(null);

  // Auto-sliding carousel for videos (if you have multiple videos)
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentVideoIndex((prevIndex) => (prevIndex + 1) % heroVideos.length);
    }, 8000); // Change video every 8 seconds

    return () => clearInterval(interval);
  }, []);

  // Video playback controls
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = 2.0; // Set playback speed to 200%
      videoRef.current.muted = true; // Mute the video
      
      const playVideo = () => {
        videoRef.current.play().catch(error => {
          console.log("Video autoplay failed:", error);
        });
      };
      
      if (isVideoLoaded) {
        playVideo();
      }
    }
  }, [currentVideoIndex, isVideoLoaded]);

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

  const handleVideoLoad = () => {
    setIsVideoLoaded(true);
    console.log("Video loaded successfully");
  };

  const handleVideoError = (e) => {
    console.error("Video failed to load. Please check if the file exists in the public folder:", heroVideos[0].src);
    e.target.style.display = 'none';
    // Show error message
    const errorDiv = document.createElement('div');
    errorDiv.style.cssText = `
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      color: white;
      text-align: center;
      background: rgba(0,0,0,0.8);
      padding: 20px;
      border-radius: 10px;
    `;
    errorDiv.innerHTML = `
      <i class="fas fa-exclamation-triangle" style="font-size: 2rem; margin-bottom: 10px;"></i>
      <p>Video failed to load</p>
      <p style="font-size: 12px; margin-top: 5px;">Please check if the video file exists in the public folder</p>
    `;
    e.target.parentElement.appendChild(errorDiv);
  };

  return (
    <section className="hero" id="home" style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      padding: '2rem 5%',
      position: 'relative',
      overflow: 'hidden'
    }}>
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
      
      <div className="hero-content" style={{ 
        display: 'flex', 
        alignItems: 'center', 
        gap: '4rem',
        width: '100%',
        maxWidth: '1400px',
        margin: '0 auto'
      }}>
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
        
        {/* Video Carousel */}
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
            border: '1px solid rgba(108, 78, 244, 0.3)',
            background: '#000'
          }}
        >
          {heroVideos.map((video, index) => (
            <motion.div
              key={index}
              className="carousel-video"
              initial={{ opacity: 0 }}
              animate={{ 
                opacity: currentVideoIndex === index ? 1 : 0,
                scale: currentVideoIndex === index ? 1 : 1.1
              }}
              transition={{ duration: 0.8 }}
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                zIndex: currentVideoIndex === index ? 1 : 0
              }}
            >
              <video
                ref={currentVideoIndex === index ? videoRef : null}
                src={video.src}
                autoPlay={currentVideoIndex === index}
                loop
                muted
                playsInline
                onLoadedData={handleVideoLoad}
                onError={handleVideoError}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover'
                }}
              />
              
              {/* Gradient Overlay */}
              <div style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                right: 0,
                padding: '2rem',
                background: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)',
                color: 'white'
              }}>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>{video.title}</h3>
                <p style={{ opacity: 0.8 }}>{video.description}</p>
              </div>
            </motion.div>
          ))}
          
          {/* Enhanced Video Controls Badge - More Visible */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            style={{
              position: 'absolute',
              top: '20px',
              right: '20px',
              zIndex: 3,
              background: 'linear-gradient(135deg, rgba(0,0,0,0.8), rgba(0,0,0,0.6))',
              backdropFilter: 'blur(10px)',
              padding: '10px 16px',
              borderRadius: '30px',
              fontSize: '14px',
              fontWeight: '600',
              color: 'white',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              border: '1px solid rgba(108, 78, 244, 0.5)',
              boxShadow: '0 4px 15px rgba(0,0,0,0.3)',
              fontFamily: 'monospace'
            }}
          >
            <motion.div
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            >
              <i className="fas fa-forward" style={{ fontSize: '14px', color: 'var(--accent)' }}></i>
            </motion.div>
            <span style={{ letterSpacing: '1px' }}>
              <strong style={{ color: 'var(--accent)' }}>200%</strong> SPEED
            </span>
            <div style={{ width: '1px', height: '20px', background: 'rgba(255,255,255,0.3)' }}></div>
            <motion.i 
              className="fas fa-volume-mute"
              animate={{ opacity: [0.6, 1, 0.6] }}
              transition={{ duration: 2, repeat: Infinity }}
              style={{ fontSize: '14px', color: 'var(--whatsapp-green)' }}
            ></motion.i>
            <span><strong>MUTED</strong></span>
          </motion.div>

          {/* Bottom Left Info Badge */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.7 }}
            style={{
              position: 'absolute',
              bottom: '20px',
              left: '20px',
              zIndex: 3,
              background: 'rgba(0,0,0,0.6)',
              backdropFilter: 'blur(5px)',
              padding: '6px 12px',
              borderRadius: '20px',
              fontSize: '11px',
              color: 'white',
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}
          >
            <i className="fas fa-info-circle"></i>
            <span>Video playing at 2x speed • Audio muted</span>
          </motion.div>
          
          {/* Carousel Indicators */}
          {heroVideos.length > 1 && (
            <div style={{
              position: 'absolute',
              bottom: '20px',
              left: '50%',
              transform: 'translateX(-50%)',
              display: 'flex',
              gap: '10px',
              zIndex: 2
            }}>
              {heroVideos.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentVideoIndex(index)}
                  style={{
                    width: '12px',
                    height: '12px',
                    borderRadius: '50%',
                    border: 'none',
                    background: currentVideoIndex === index ? 'var(--accent)' : 'rgba(255,255,255,0.5)',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease'
                  }}
                />
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}