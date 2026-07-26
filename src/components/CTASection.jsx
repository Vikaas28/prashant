import { motion } from 'framer-motion';

const CTASection = () => {
  return (
    <section className="cta-section">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="cta-box"
        style={{
          background: 'var(--accent-primary)',
          color: '#fff',
          border: 'none',
          boxShadow: '0 20px 40px rgba(31, 71, 255, 0.2)'
        }}
      >
        <div className="cta-content">
          <h2 className="cta-title" style={{color: '#fff'}}>Ready to create something amazing?</h2>
          <div style={{display: 'flex', gap: '20px', justifyContent: 'center'}}>
            <a href="#contact" className="btn-primary" style={{background: '#fff', color: 'var(--accent-primary)'}}>Start a Project</a>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default CTASection;
