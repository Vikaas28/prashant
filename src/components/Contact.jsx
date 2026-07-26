import { motion } from 'framer-motion';
import { Mail, MessageCircle } from 'lucide-react';
import { FaInstagram, FaYoutube, FaLinkedin } from 'react-icons/fa';

const Contact = () => {
  return (
    <section id="contact">
      <div className="section-header">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="section-title"
        >
          Let's <span className="text-gradient">Connect</span>
        </motion.h2>
      </div>

      <div className="contact-container">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="contact-info"
        >
          <div className="contact-item">
            <div className="contact-icon"><Mail /></div>
            <div>
              <h3>Email</h3>
              <p className="text-secondary">
                <a href="mailto:contact@prashant.film" style={{textDecoration: 'underline'}}>contact@prashant.film</a>
              </p>
            </div>
          </div>
          <div className="contact-item">
            <div className="contact-icon"><MessageCircle /></div>
            <div>
              <h3>WhatsApp / Phone</h3>
              <p className="text-secondary">+1 (555) 123-4567</p>
            </div>
          </div>
          <div className="contact-item">
            <div className="contact-icon"><FaInstagram size={24} /></div>
            <div>
              <h3>Instagram</h3>
              <p className="text-secondary">
                <a href="https://www.instagram.com/prshntfilms?igsh=OGY0NjA3aHN3Njkw&utm_source=qr" target="_blank" rel="noreferrer" style={{textDecoration: 'underline'}}>@prshntfilms</a>
              </p>
            </div>
          </div>
        </motion.div>

        <motion.form 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="contact-form glass"
          onSubmit={(e) => e.preventDefault()}
        >
          <div className="form-group">
            <input type="text" className="form-control" placeholder="Your Name" required />
          </div>
          <div className="form-group">
            <input type="email" className="form-control" placeholder="Your Email Address" required />
          </div>
          <div className="form-group">
            <textarea className="form-control" placeholder="How can I help you? Tell me about your project..." required></textarea>
          </div>
          <button type="submit" className="btn-primary" style={{width: '100%'}}>Send Message</button>
        </motion.form>
      </div>
    </section>
  );
};

export default Contact;
