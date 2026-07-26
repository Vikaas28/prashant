import { motion } from 'framer-motion';
import premiereIcon from "../assets/icons/premiere.svg";
import aeIcon from "../assets/icons/aftereffects.svg";
import resolveIcon from "../assets/icons/resolve.svg";
import psIcon from "../assets/icons/photoshop.svg";
import toolboxIcon from "../assets/icons/toolbox.svg";

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="hero__intro">
        <motion.p 
          className="hero__kicker"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
        >
          Creative Portfolio
        </motion.p>
        
        <motion.h1 
          className="hero__name"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
        >
          Prashant<span>.</span>
        </motion.h1>
        
        <motion.p 
          className="hero__copy"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
        >
          A passionate videographer and reel creator dedicated to producing high-quality cinematic visuals that elevate your brand and captivate audiences worldwide.
        </motion.p>
        
        <motion.div 
          className="hero-tools"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}
        >
          <div className="hero-tools__list">
            <div className="hero-tool" title="Adobe Premiere Pro">
              <img src={premiereIcon} alt="Premiere Pro" />
            </div>
            <div className="hero-tool" title="DaVinci Resolve">
              <img src={resolveIcon} alt="DaVinci Resolve" />
            </div>
            <div className="hero-tool" title="Adobe After Effects">
              <img src={aeIcon} alt="After Effects" />
            </div>
            <div className="hero-tool" title="Adobe Photoshop">
              <img src={psIcon} alt="Photoshop" />
            </div>
            <div className="hero-tool" title="Other Tools">
              <img src={toolboxIcon} alt="Toolbox" />
            </div>
          </div>
        </motion.div>

        <motion.div 
          className="hero-buttons"
          style={{marginTop: '32px'}}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.5 }}
        >
          <a href="#portfolio" className="btn-primary" style={{display: 'inline-block'}}>View Work</a>
          <a href="#contact" className="btn-secondary" style={{display: 'inline-block'}}>Get in Touch</a>
        </motion.div>
      </div>
      
      <motion.div 
        className="hero__portrait"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, ease: "easeOut", delay: 0.3 }}
      >
        <img src="/prashant-cutout.png" alt="Portrait of Prashant" />
        <h2 className="hero__image-subtitle">Creative Editor</h2>
      </motion.div>
    </section>
  );
};

export default Hero;
