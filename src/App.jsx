import { useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import About from "./components/About";
import Community from "./components/Community";
import JoinForm from "./components/JoinForm";
import CTA from "./components/CTA";
import Footer from "./components/Footer";
import AudioPlayer from "./components/AudioPlayer";
import MusicWave from "./components/MusicWave";
import { Toaster } from "react-hot-toast";
import { motion, useScroll, useTransform } from "framer-motion";
import { MusicProvider } from "./context/MusicContext";

export default function App() {
  const { scrollYProgress } = useScroll();
  const backgroundY = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);
  
  useEffect(() => {
    // Add Font Awesome
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css';
    document.head.appendChild(link);

    // Enhanced Intersection Observer for scroll-triggered animations
    const observerOptions = {
      threshold: 0.2,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          
          // Add staggered animation for children
          const children = entry.target.querySelectorAll('.stagger-item');
          children.forEach((child, index) => {
            setTimeout(() => {
              child.classList.add('revealed');
            }, index * 100);
          });
        }
      });
    }, observerOptions);

    // Observe sections and elements
    document.querySelectorAll('section, .scroll-reveal, .scroll-scale, .scroll-rotate').forEach(el => {
      observer.observe(el);
    });

    // Parallax effect on scroll
    const handleParallax = () => {
      const scrolled = window.pageYOffset;
      const parallaxElements = document.querySelectorAll('.parallax');
      
      parallaxElements.forEach(element => {
        const speed = element.dataset.speed || 0.5;
        const yPos = -(scrolled * speed);
        element.style.transform = `translateY(${yPos}px)`;
      });
    };

    window.addEventListener('scroll', handleParallax);

    // Button ripple effect
    const addRippleEffect = (button) => {
      button.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;

        ripple.style.cssText = `
          position: absolute;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.6);
          transform: scale(0);
          animation: ripple-animation 0.6s linear;
          width: ${size}px;
          height: ${size}px;
          top: ${y}px;
          left: ${x}px;
          pointer-events: none;
        `;

        this.style.position = 'relative';
        this.style.overflow = 'hidden';
        this.appendChild(ripple);
        setTimeout(() => ripple.remove(), 600);
      });
    };

    document.querySelectorAll('.cta-button, .secondary-button, .whatsapp-button, .submit-button').forEach(addRippleEffect);

    return () => {
      document.head.removeChild(link);
      window.removeEventListener('scroll', handleParallax);
    };
  }, []);

  return (
    <MusicProvider>
      {/* Background parallax element */}
      <motion.div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'radial-gradient(circle at 20% 50%, rgba(108, 78, 244, 0.1) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(255, 78, 140, 0.1) 0%, transparent 50%)',
          y: backgroundY,
          zIndex: -2,
          pointerEvents: 'none'
        }}
      />
      
      {/* Scroll progress bar */}
      <motion.div 
        className="scroll-progress"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          height: '3px',
          background: 'linear-gradient(to right, var(--primary), var(--accent))',
          transformOrigin: '0%',
          scaleX: scrollYProgress,
          zIndex: 1001
        }}
      />
      
      <Navbar />
      <MusicWave />
      <AudioPlayer />
      
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <Hero />
        <Features />
        <About />
        <Community />
        <JoinForm />
        <CTA />
        <Footer />
      </motion.div>
      
      <Toaster 
        position="top-center"
        toastOptions={{
          style: {
            background: 'var(--dark-light)',
            color: 'var(--text)',
            border: '1px solid rgba(108, 78, 244, 0.3)',
          },
          duration: 4000,
        }}
      />
    </MusicProvider>
  );
}