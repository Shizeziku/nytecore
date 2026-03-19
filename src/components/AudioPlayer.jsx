import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function AudioPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [volume, setVolume] = useState(50);
  const audioRef = useRef(null);

  useEffect(() => {
    // Create audio element
    audioRef.current = new Audio("/nightlife-music.mp3"); // Add your music file to public folder
    audioRef.current.loop = true;
    audioRef.current.volume = volume / 100;

    // Cleanup on unmount
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume / 100;
    }
  }, [volume]);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        // Play with user interaction (required by browsers)
        audioRef.current.play().catch(error => {
          console.log("Playback failed:", error);
          // Most browsers require user interaction first
        });
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleVisibility = () => {
    setIsVisible(!isVisible);
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ x: 100, opacity: 0 }}
        animate={{ x: isVisible ? 0 : 80, opacity: 1 }}
        transition={{ type: "spring", damping: 20 }}
        style={{
          position: 'fixed',
          bottom: '20px',
          right: '20px',
          zIndex: 9999,
          display: 'flex',
          alignItems: 'center',
          gap: '10px'
        }}
      >
        {/* Main Audio Player */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          whileHover={{ scale: 1.05 }}
          style={{
            background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
            borderRadius: '50px',
            padding: '12px 20px',
            display: 'flex',
            alignItems: 'center',
            gap: '15px',
            boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
            border: '1px solid rgba(255,255,255,0.2)',
            backdropFilter: 'blur(10px)',
            cursor: 'pointer'
          }}
        >
          {/* Play/Pause Button */}
          <motion.button
            onClick={togglePlay}
            whileTap={{ scale: 0.9 }}
            whileHover={{ scale: 1.1 }}
            style={{
              background: 'white',
              border: 'none',
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              color: 'var(--primary)',
              fontSize: '1.2rem',
              boxShadow: '0 5px 15px rgba(0,0,0,0.2)'
            }}
          >
            <i className={`fas fa-${isPlaying ? 'pause' : 'play'}`}></i>
          </motion.button>

          {/* Song Info */}
          <div style={{ color: 'white', minWidth: '120px' }}>
            <div style={{ fontSize: '0.8rem', opacity: 0.8 }}>Now Playing</div>
            <div style={{ fontWeight: '600', fontSize: '0.9rem' }}>Nightlife Vibes</div>
          </div>

          {/* Volume Control */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
            <i className="fas fa-volume-down" style={{ color: 'white', fontSize: '0.8rem' }}></i>
            <input
              type="range"
              min="0"
              max="100"
              value={volume}
              onChange={(e) => setVolume(e.target.value)}
              onClick={(e) => e.stopPropagation()}
              style={{
                width: '60px',
                height: '4px',
                background: 'rgba(255,255,255,0.3)',
                borderRadius: '2px',
                outline: 'none',
                cursor: 'pointer'
              }}
            />
            <i className="fas fa-volume-up" style={{ color: 'white', fontSize: '0.8rem' }}></i>
          </div>

          {/* Toggle Visibility Button */}
          <motion.button
            onClick={toggleVisibility}
            whileTap={{ scale: 0.9 }}
            style={{
              background: 'transparent',
              border: 'none',
              color: 'white',
              cursor: 'pointer',
              fontSize: '1rem',
              marginLeft: '5px'
            }}
          >
            <i className={`fas fa-chevron-${isVisible ? 'right' : 'left'}`}></i>
          </motion.button>
        </motion.div>

        {/* Minimized Player */}
        {!isVisible && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            whileHover={{ scale: 1.1 }}
            onClick={toggleVisibility}
            style={{
              background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
              borderRadius: '50%',
              width: '50px',
              height: '50px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
              border: '1px solid rgba(255,255,255,0.2)',
              cursor: 'pointer'
            }}
          >
            <i className="fas fa-music" style={{ color: 'white', fontSize: '1.2rem' }}></i>
          </motion.div>
        )}
      </motion.div>
    </AnimatePresence>
  );
}