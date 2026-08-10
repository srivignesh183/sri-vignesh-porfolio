import React from 'react';
import { motion } from 'framer-motion';
import Tilt from 'react-parallax-tilt';

const Skills = () => {
  const skillCategories = [
    { title: "Languages", span: "span 4", skills: ["Java", "Python", "C", "C++"] },
    { title: "Frontend", span: "span 8", skills: ["HTML", "CSS", "JavaScript", "React", "Vite"] },
    { title: "Backend", span: "span 6", skills: ["Node.js", "Express.js", "Java Spring Boot", "REST APIs"] },
    { title: "Databases", span: "span 6", skills: ["PostgreSQL", "MongoDB", "SQL"] },
    { title: "AI / ML", span: "span 12", skills: ["Machine Learning", "Generative AI", "Google Colab", "AI APIs"] },
    { title: "Cloud & DevOps", span: "span 6", skills: ["AWS Concepts", "GitHub Actions", "Docker"] },
    { title: "Tools & Security", span: "span 6", skills: ["Git", "Postman", "Firebase Auth", "JWT"] }
  ];

  return (
    <section id="skills" style={{ background: 'var(--bg-secondary)', borderTop: '1px solid var(--border-color)' }}>
      <div className="container">
        <h2>Technical Arsenal</h2>
        
        <div className="bento-grid" style={{ marginTop: '3rem' }}>
          {skillCategories.map((category, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
              className="skill-wrapper"
              data-span={category.span}
              style={{ gridColumn: 'span 12' }}
            >
              <Tilt tiltMaxAngleX={4} tiltMaxAngleY={4} scale={1.01} transitionSpeed={2500} className="bento-item" style={{ height: '100%' }}>
                <h3 style={{ fontSize: '1.2rem', marginBottom: '1.5rem', color: 'var(--text-secondary)' }}>
                  {category.title}
                </h3>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                  {category.skills.map((skill, i) => (
                    <span 
                      key={i} 
                      style={{ 
                        padding: '0.5rem 1rem', 
                        background: 'rgba(255,255,255,0.03)', 
                        border: '1px solid var(--border-color)',
                        borderRadius: 'var(--radius-sm)',
                        fontSize: '0.9rem',
                        color: 'var(--text-primary)',
                        fontWeight: 500
                      }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </Tilt>
            </motion.div>
          ))}
        </div>
      </div>
      <style>{`
        @media (min-width: 1024px) {
          .skill-wrapper[data-span="span 4"] { grid-column: span 4 !important; }
          .skill-wrapper[data-span="span 6"] { grid-column: span 6 !important; }
          .skill-wrapper[data-span="span 8"] { grid-column: span 8 !important; }
          .skill-wrapper[data-span="span 12"] { grid-column: span 12 !important; }
        }
      `}</style>
    </section>
  );
};

export default Skills;
