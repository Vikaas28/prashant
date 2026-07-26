import { motion } from 'framer-motion';

const steps = [
  { num: '01', title: 'Discovery', desc: 'We start with a deep dive into your brand, goals, and target audience to understand exactly what you need.' },
  { num: '02', title: 'Planning', desc: 'Storyboarding, shot lists, and creative direction. We map out every detail before editing begins.' },
  { num: '03', title: 'Editing', desc: 'The magic happens here. Cutting, color grading, sound design, and motion graphics come together.' },
  { num: '04', title: 'Review', desc: 'You review the draft. We collaborate on revisions to ensure the final product exceeds expectations.' },
  { num: '05', title: 'Delivery', desc: 'Final export in all necessary formats optimized for your specific platforms.' }
];

const Process = () => {
  return (
    <section id="process">
      <div className="section-header">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="section-title"
        >
          The <span className="text-gradient">Process</span>
        </motion.h2>
      </div>

      <div className="process-timeline">
        {steps.map((step, index) => (
          <motion.div 
            key={index}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="process-item"
          >
            <div className="process-number">{step.num}</div>
            <div className="process-content">
              <h3 className="process-title">{step.title}</h3>
              <p className="process-desc">{step.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Process;
