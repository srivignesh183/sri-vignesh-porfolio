import React from 'react';
import { motion } from 'framer-motion';

const Philosophy = () => {
  const values = [
    {
      title: "Performance First",
      desc: "Code should be written with efficiency in mind. I believe in minimizing latency and building scalable architectures from day one."
    },
    {
      title: "Clean & Maintainable",
      desc: "Code is read more often than it is written. I prioritize readable, self-documenting code and strong modular design principles."
    },
    {
      title: "User-Centric Design",
      desc: "Great engineering is invisible. I focus on creating seamless, accessible, and intuitive experiences for the end user."
    },
    {
      title: "Continuous Evolution",
      desc: "The tech landscape shifts rapidly. I am committed to continuously exploring modern paradigms, from AI integration to advanced cloud infrastructure."
    }
  ];

  return (
    <section id="philosophy">
      <div className="container">
        <h2>Engineering Philosophy</h2>
        
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.5rem', marginTop: '3rem' }}>
          {values.map((value, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              style={{ 
                flex: '1 1 300px',
                padding: '2rem', 
                background: 'rgba(255,255,255,0.02)', 
                border: '1px solid var(--border-color)', 
                borderRadius: 'var(--radius-md)'
              }}
            >
              <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem', color: 'var(--text-primary)' }}>{value.title}</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', lineHeight: '1.6' }}>{value.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Philosophy;
