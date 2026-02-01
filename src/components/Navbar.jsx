import { useEffect, useState } from "react";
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
    <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
      <div className="logo">
        <i className="fas fa-moon" style={{ color: "var(--accent)", fontSize: "2rem", marginRight: "10px" }}></i>
        <span>NYTECORE</span>
      </div>
      
      <ul className="nav-links">
        {navLinks.map((link) => (
          <li key={link.to}>
            <Link
              to={link.to}
              spy={true}
              smooth={true}
              offset={-80}
              duration={500}
              className="cursor-pointer"
            >
              {link.name}
            </Link>
          </li>
        ))}
      </ul>
      
      <button className="cta-button">Get The App</button>
    </nav>
  );
}