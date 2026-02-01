import { useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import About from "./components/About";
import Community from "./components/Community";
import JoinForm from "./components/JoinForm";
import CTA from "./components/CTA";
import Footer from "./components/Footer";
import { Toaster } from "react-hot-toast";

export default function App() {
  useEffect(() => {
    // Add Font Awesome
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css';
    document.head.appendChild(link);

    // Intersection Observer for fade-in animations
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('fade-in');
        }
      });
    }, observerOptions);

    document.querySelectorAll('.section-title, .feature-card, .about-text, .about-visual, .community-content, .form-container, .cta-section h2, .cta-section p, .cta-section div').forEach(el => {
      observer.observe(el);
    });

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
        `;

        this.appendChild(ripple);
        setTimeout(() => ripple.remove(), 600);
      });
    };

    document.querySelectorAll('.cta-button, .secondary-button, .whatsapp-button, .submit-button').forEach(addRippleEffect);

    return () => {
      document.head.removeChild(link);
    };
  }, []);

  return (
    <>
      <Navbar />
      <Hero />
      <Features />
      <About />
      <Community />
      <JoinForm />
      <CTA />
      <Footer />
      <Toaster 
        position="top-center"
        toastOptions={{
          style: {
            background: 'var(--dark-light)',
            color: 'var(--text)',
            border: '1px solid rgba(108, 78, 244, 0.3)',
          },
        }}
      />
    </>
  );
}