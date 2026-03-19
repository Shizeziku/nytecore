import { motion } from "framer-motion";
import { useMusic } from "../context/MusicContext";

export default function MusicWave() {
  const { isPlaying } = useMusic();

  return (
    <div style={{
      position: 'fixed',
      top: '20px',
      right: '20px',
      zIndex: 9998,
      display: 'flex',
      alignItems: 'center',
      gap: '3px',
      opacity: isPlaying ? 1 : 0.3,
      transition: 'opacity 0.3s ease'
    }}>
      {[1, 2, 3, 4, 5].map((i) => (
        <motion.div
          key={i}
          animate={{
            height: isPlaying ? [20, 40, 20, 30, 20] : 20,
          }}
          transition={{
            duration: 1,
            repeat: Infinity,
            delay: i * 0.1,
            ease: "easeInOut"
          }}
          style={{
            width: '4px',
            height: '20px',
            background: 'linear-gradient(to top, var(--primary), var(--accent))',
            borderRadius: '2px',
          }}
        />
      ))}
    </div>
  );
}