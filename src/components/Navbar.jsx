import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`navbar ${scrolled ? 'scrolled' : ''}`}
    >
      <div style={{display: 'flex', alignItems: 'baseline', gap: '10px'}}>
        <div className="nav-logo">PRASHANT<span>.</span></div>
        <span className="nav-role">FILM EDITOR | VIDEO EDITOR</span>
      </div>
      
      <ul className="nav-links">
        <li><a href="#portfolio" className="nav-link">Portfolio</a></li>
        <li><a href="#services" className="nav-link">Services</a></li>
        <li><a href="#about" className="nav-link">About</a></li>
        <li><a href="#contact" className="nav-link">Contact</a></li>
      </ul>
      <a href="#contact" className="nav-cta">Hire Me</a>
    </motion.nav>
  );
};

export default Navbar;
