import React from 'react';
import { motion } from 'framer-motion';

const Journey = () => {
  const timeline = [
    {
      title: "Engineering Journey",
      subtitle: "3rd-Year Engineering Student",
      description: "Pursuing an engineering degree, focusing on core computer science fundamentals and practical software development."
    },
    {
      title: "Full-Stack Development",
      subtitle: "Web Technologies",
      description: "Learning and building applications using React, Node.js, Express, Java Spring Boot and databases."
    },
    {
      title: "Java Development",
      subtitle: "Backend & OOP",
      description: "Building programming fundamentals and backend development skills using Java."
    },
    {
      title: "AI & Generative AI",
      subtitle: "Modern Technologies",
      description: "Exploring machine learning concepts, Generative AI and AI-powered application development."
    },
    {
      title: "Hackathons",
      subtitle: "Practical Problem Solving",
      description: "Participating in hackathons and developing project ideas focused on solving practical problems."
    },
    {
      title: "Hands-on Learning",
      subtitle: "Continuous Growth",
      description: "Learning through coding challenges, projects, experimentation and developer tools."
    }
  ];

  return (
    <section id="journey" style={{ background: 'var(--bg-secondary)' }}>
      <div className="container">
        <h2>My Learning Journey</h2>
        
        <div style={{ position: 'relative', marginTop: '4rem' }}>
          {/* Timeline Line */}
          <div style={{ position: 'absolute', left: '16px', top: '0', bottom: '0', width: '2px', background: 'var(--border-color)' }}></div>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
            {timeline.map((item, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                style={{ display: 'flex', gap: '2rem', position: 'relative' }}
              >
                <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: 'var(--accent-primary)', position: 'absolute', left: '11px', top: '6px', boxShadow: '0 0 10px var(--accent-primary)' }}></div>
                
                <div style={{ paddingLeft: '3rem' }}>
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{item.subtitle}</span>
                  <h3 style={{ fontSize: '1.4rem', margin: '0.3rem 0 0.8rem 0' }}>{item.title}</h3>
                  <p style={{ color: 'var(--text-secondary)', maxWidth: '600px' }}>{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Journey;
