import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';

const Education = () => {
  const relevantAreas = [
    "Data Structures & Algorithms",
    "Object-Oriented Programming",
    "Database Management Systems",
    "Operating Systems",
    "Computer Networks",
    "Full-Stack Development",
    "Cloud Computing",
    "Artificial Intelligence"
  ];

  return (
    <section id="education">
      <div className="container">
        <h2>Education</h2>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="card"
          style={{ marginTop: '3rem', position: 'relative', overflow: 'hidden' }}
        >
          {/* Subtle decoration */}
          <div style={{ position: 'absolute', top: 0, right: 0, padding: '2rem', opacity: 0.05 }}>
            <GraduationCap size={150} />
          </div>

          <div style={{ position: 'relative', zIndex: 1 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', alignItems: 'flex-start' }}>
              <div>
                <h3 style={{ fontSize: '1.5rem', color: 'var(--accent-primary)' }}>Sri Eshwar College of Engineering</h3>
                <p style={{ fontSize: '1.1rem', margin: '0.5rem 0', fontWeight: 500 }}>Engineering</p>
                <p style={{ color: 'var(--text-muted)' }}>Affiliated to Anna University</p>
              </div>
              <div style={{ textAlign: 'right' }}>
                <span style={{ display: 'inline-block', padding: '0.4rem 0.8rem', background: 'rgba(255,255,255,0.1)', borderRadius: 'var(--radius-sm)', fontSize: '0.85rem', fontWeight: 600 }}>
                  2024 – 2028
                </span>
                <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem', fontSize: '0.9rem' }}>3rd-Year Student</p>
              </div>
            </div>

            <div style={{ marginTop: '3rem', paddingTop: '2rem', borderTop: '1px solid var(--border-color)' }}>
              <h4 style={{ marginBottom: '1rem', fontSize: '1.1rem' }}>Relevant Areas</h4>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.8rem' }}>
                {relevantAreas.map((area, idx) => (
                  <span key={idx} style={{ padding: '0.4rem 0.8rem', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-sm)', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                    {area}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Education;
