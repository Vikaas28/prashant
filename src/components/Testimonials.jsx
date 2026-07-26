import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const testimonials = [
  { name: 'Sarah Jenkins', role: 'Marketing Director', text: 'Prashant took our raw footage and turned it into a cinematic masterpiece. Our engagement skyrocketed by 300%!' },
  { name: 'David Chen', role: 'YouTuber (1M+ Subs)', text: 'The editing pace, the sound design... everything is just perfectly crafted. Best editor I have worked with.' },
  { name: 'Emily Rogers', role: 'Agency Founder', text: 'Professional, fast, and incredibly creative. Prashant understands exactly what a brand needs to stand out.' },
  { name: 'Michael Ross', role: 'Film Director', text: 'His color grading skills are on par with Hollywood studios. Gave our indie film the premium look it deserved.' }
];

const Testimonials = () => {
  return (
    <section id="testimonials">
      <div className="section-header">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="section-title"
        >
          Client <span className="text-gradient">Stories</span>
        </motion.h2>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="testimonials-slider"
      >
        {testimonials.map((t, index) => (
          <div key={index} className="testimonial-card">
            <div className="stars">
              {[...Array(5)].map((_, i) => <Star key={i} size={18} fill="currentColor" />)}
            </div>
            <p className="testimonial-text">"{t.text}"</p>
            <div className="client-info">
              <div className="client-avatar" style={{
                width: 50, 
                height: 50, 
                borderRadius: '50%', 
                background: 'var(--accent-secondary)', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                fontFamily: 'var(--font-heading)',
                fontWeight: 700,
                color: 'var(--accent-primary)',
                fontSize: '1.2rem'
              }}>
                {t.name.charAt(0)}
              </div>
              <div>
                <h4 className="client-name">{t.name}</h4>
                <span className="client-role">{t.role}</span>
              </div>
            </div>
          </div>
        ))}
      </motion.div>
    </section>
  );
};

export default Testimonials;
