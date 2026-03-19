import { useState, useEffect } from "react";
import { Link } from "react-scroll";
import { motion } from "framer-motion";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { name: "Home", to: "home" },
    { name: "Features", to: "features" },
    { name: "About", to: "about" },
    { name: "Community", to: "community" },
    { name: "Join Us", to: "form" },
    { name: "Download", to: "download" },
  ];

  return (
    <motion.nav 
      className={`navbar ${scrolled ? "scrolled" : ""}`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      style={{
        position: 'relative', // Changed from 'fixed' to 'relative'
        width: '100%',
        padding: '1.2rem 5%',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: 'rgba(10, 11, 20, 0.9)',
        backdropFilter: 'blur(10px)',
        zIndex: 1000,
        borderBottom: '1px solid rgba(108, 78, 244, 0.2)',
        transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.1)'
      }}
    >
      <motion.div 
        className="logo"
        whileHover={{ scale: 1.05 }}
        style={{ display: 'flex', alignItems: 'center' }}
      >
        <i className="fas fa-moon" style={{ color: "var(--accent)", fontSize: "2rem", marginRight: "10px" }}></i>
        <span style={{ fontSize: '1.5rem', fontWeight: '700' }}>NYTECORE</span>
      </motion.div>
      
      <ul className="nav-links" style={{ display: 'flex', gap: '2rem', listStyle: 'none' }}>
        {navLinks.map((link, index) => (
          <motion.li 
            key={link.to}
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Link
              to={link.to}
              spy={true}
              smooth={true}
              offset={-80}
              duration={500}
              className="cursor-pointer"
              style={{
                color: 'var(--text)',
                textDecoration: 'none',
                fontWeight: '500',
                position: 'relative',
                padding: '0.5rem 0',
                transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.1)'
              }}
              activeClass="active"
            >
              {link.name}
            </Link>
          </motion.li>
        ))}
      </ul>
      
      <motion.button 
        className="cta-button"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        style={{
          background: 'linear-gradient(to right, var(--primary), var(--secondary))',
          color: 'white',
          border: 'none',
          padding: '0.8rem 1.8rem',
          borderRadius: '50px',
          fontWeight: '600',
          cursor: 'pointer',
          transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.1)',
          boxShadow: '0 4px 15px rgba(108, 78, 244, 0.3)',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        Get The App
      </motion.button>
    </motion.nav>
  );
}