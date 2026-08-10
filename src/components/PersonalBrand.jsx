import React from 'react';
import { motion } from 'framer-motion';

const PersonalBrand = () => {
  return (
    <section id="brand" style={{ padding: '8rem 0', textAlign: 'center', position: 'relative' }}>
      <div className="container">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          style={{ maxWidth: '800px', margin: '0 auto' }}
        >
          <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', lineHeight: 1.2, marginBottom: '2rem', background: 'none', WebkitTextFillColor: 'initial', color: 'var(--text-primary)' }}>
            "I don't just want to learn technology. <br />
            <span className="text-gradient">I want to build with it.</span>"
          </h2>
          <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)' }}>
            Every project is an opportunity to understand something deeper, solve a real problem and become a better developer.
          </p>
        </motion.div>
      </div>
      
      {/* Decorative gradient */}
      <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '100%', height: '100%', background: 'radial-gradient(ellipse at center, rgba(139, 92, 246, 0.08) 0%, rgba(10,10,10,0) 60%)', zIndex: -1, pointerEvents: 'none' }}></div>
    </section>
  );
};

export default PersonalBrand;
