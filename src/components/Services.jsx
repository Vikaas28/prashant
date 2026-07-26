import { motion } from 'framer-motion';
import { Film, Video, Scissors, Palette, Smartphone } from 'lucide-react';
import { FaYoutube } from 'react-icons/fa';

const services = [
  { icon: <Film size={32} />, title: 'Commercial Ads', desc: 'High-end commercial video editing that sells your product and tells your brand story.' },
  { icon: <Smartphone size={32} />, title: 'Reels & TikTok', desc: 'Fast-paced, engaging short-form content optimized for maximum retention and virality.' },
  { icon: <Palette size={32} />, title: 'Color Grading', desc: 'Cinematic color correction and grading to give your footage a premium, Hollywood look.' },
  { icon: <Scissors size={32} />, title: 'Video Editing', desc: 'Seamless narrative editing for short films, documentaries, and corporate videos.' },
  { icon: <FaYoutube size={32} />, title: 'YouTube Editing', desc: 'Dynamic YouTube edits with motion graphics, sound design, and retention hooks.' },
  { icon: <Video size={32} />, title: 'Motion Graphics', desc: 'Custom animations, titles, and visual effects to elevate your video production.' },
];

const Services = () => {
  return (
    <section id="services">
      <div className="section-header">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="section-title"
        >
          My <span className="text-gradient">Expertise</span>
        </motion.h2>
      </div>

      <div className="services-grid">
        {services.map((service, index) => (
          <motion.div 
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="service-card"
          >
            <div className="service-icon">
              {service.icon}
            </div>
            <h3 className="service-title">{service.title}</h3>
            <p className="service-desc">{service.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Services;
