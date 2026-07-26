import { motion, useInView } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';

const AnimatedCounter = ({ from, to, duration }) => {
  const [count, setCount] = useState(from);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      let startTime;
      const step = (timestamp) => {
        if (!startTime) startTime = timestamp;
        const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
        setCount(Math.floor(progress * (to - from) + from));
        if (progress < 1) {
          window.requestAnimationFrame(step);
        }
      };
      window.requestAnimationFrame(step);
    }
  }, [isInView, from, to, duration]);

  return <span ref={ref}>{count}</span>;
};

const About = () => {
  return (
    <section id="about">
      <div className="about-container">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="about-image"
        >
          <img src="/prashant.jpg" alt="Prashant" />
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="about-content"
        >
          <h2 className="section-title">Beyond The <span className="text-gradient">Lens</span></h2>
          <p className="hero__copy">
            I am Prashant, a passionate videographer and reel creator with a profound dedication to visual arts. 
            I specialize in transforming everyday moments into captivating cinematic experiences. By blending modern shooting techniques with precise, high-end editing, I help creators and businesses effectively tell their stories and grow their audience.
          </p>
          <p className="hero__copy">
            My workflow combines industry-standard tools like Adobe Premiere Pro, After Effects, and DaVinci Resolve to ensure every frame meets a standard of absolute perfection.
          </p>
          
          <div className="about-stats">
            <div className="stat-item">
              <div className="stat-number"><AnimatedCounter from={0} to={500} duration={2} />+</div>
              <div className="stat-label">Projects Completed</div>
            </div>
            <div className="stat-item">
              <div className="stat-number"><AnimatedCounter from={0} to={50} duration={2} />M+</div>
              <div className="stat-label">Views Generated</div>
            </div>
            <div className="stat-item">
              <div className="stat-number"><AnimatedCounter from={0} to={120} duration={2} />+</div>
              <div className="stat-label">Happy Clients</div>
            </div>
            <div className="stat-item">
              <div className="stat-number"><AnimatedCounter from={0} to={5} duration={2} />+</div>
              <div className="stat-label">Years Experience</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
