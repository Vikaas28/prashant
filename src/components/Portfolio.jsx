import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const projects = [
  { id: 1, title: 'Nike Air Max', client: 'Nike', category: 'Commercial' },
  { id: 2, title: 'Summer Vibes', client: 'Travel Co', category: 'Reels' },
  { id: 3, title: 'Tech Review', client: 'TechTuber', category: 'YouTube' },
  { id: 4, title: 'Midnight City', client: 'Indie Artist', category: 'Music Videos' },
  { id: 5, title: 'Corporate Vision', client: 'Startup Inc', category: 'Corporate' },
  { id: 6, title: 'Eternal Love', client: 'Emma & John', category: 'Wedding' },
];

const filters = ['All', 'Commercial', 'Reels', 'Music Videos', 'YouTube', 'Corporate', 'Wedding'];

const categoryColors = {
  'Commercial': '#1f47ff',
  'Reels': '#e84393',
  'YouTube': '#e74c3c',
  'Music Videos': '#8e44ad',
  'Corporate': '#2d3436',
  'Wedding': '#d4a574',
};

const Portfolio = () => {
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredProjects = activeFilter === 'All' 
    ? projects 
    : projects.filter(p => p.category === activeFilter);

  return (
    <section id="portfolio">
      <div className="section-header">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="section-title"
        >
          Featured <span className="text-gradient">Work</span>
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="section-subtitle"
        >
          A selection of my best cinematic edits.
        </motion.p>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="portfolio-filters"
      >
        {filters.map(filter => (
          <button 
            key={filter}
            className={`filter-btn ${activeFilter === filter ? 'active' : ''}`}
            onClick={() => setActiveFilter(filter)}
          >
            {filter}
          </button>
        ))}
      </motion.div>

      <motion.div layout className="portfolio-grid">
        <AnimatePresence>
          {filteredProjects.map((project) => (
            <motion.div 
              key={project.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4 }}
              className="portfolio-card"
              style={{ background: categoryColors[project.category] || '#1a1a2e' }}
            >
              <div className="portfolio-card-inner">
                <span className="portfolio-category">{project.category}</span>
                <h3 className="portfolio-title" style={{color: '#fff'}}>{project.title}</h3>
                <p className="portfolio-client" style={{color: 'rgba(255,255,255,0.7)'}}>Client: {project.client}</p>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
};

export default Portfolio;
