import React from 'react';
import { motion } from 'framer-motion';
import { Code, Brain, Lightbulb, Terminal } from 'lucide-react';
import Tilt from 'react-parallax-tilt';

const About = () => {
  return (
    <section id="about">
      <div className="container">
        <h2>A little about me</h2>
        
        <div className="bento-grid" style={{ marginTop: '3rem' }}>
          
          {/* Main Bio Card */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bento-wrapper"
          >
            <Tilt tiltMaxAngleX={2} tiltMaxAngleY={2} scale={1.01} transitionSpeed={2500} className="bento-item" style={{ height: '100%' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem', color: 'var(--text-secondary)' }}>
                 <Terminal size={18} />
                 <span style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Developer Profile</span>
              </div>
              <h3 style={{ fontSize: '2.5rem', marginBottom: '1rem', fontWeight: 600 }}>Crafting code that makes an impact.</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', maxWidth: '800px', marginBottom: '1.5rem' }}>
                I'm Sri Vignesh S, a 3rd-year engineering student who enjoys turning ideas into practical software solutions. My development journey spans Java, Full-Stack Development, databases, AI, and modern web technologies.
              </p>
              <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', maxWidth: '800px' }}>
                From event management and travel applications to AI-focused ideas and accessibility-oriented platforms, I build to solve real-world problems.
              </p>
            </Tilt>
          </motion.div>

          {/* Value Props - Bento Row */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="bento-wrapper-small"
          >
            <Tilt tiltMaxAngleX={5} tiltMaxAngleY={5} scale={1.02} transitionSpeed={2500} className="bento-item" style={{ height: '100%' }}>
              <div style={{ padding: '1rem', background: 'rgba(255,255,255,0.03)', borderRadius: 'var(--radius-sm)', width: 'fit-content', marginBottom: '1rem' }}>
                <Code size={24} className="text-gradient" />
              </div>
              <h4 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>Architecture</h4>
              <p style={{ color: 'var(--text-muted)' }}>Building scalable, full-stack systems from database design to UI.</p>
            </Tilt>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="bento-wrapper-small"
          >
            <Tilt tiltMaxAngleX={5} tiltMaxAngleY={5} scale={1.02} transitionSpeed={2500} className="bento-item" style={{ height: '100%' }}>
              <div style={{ padding: '1rem', background: 'rgba(255,255,255,0.03)', borderRadius: 'var(--radius-sm)', width: 'fit-content', marginBottom: '1rem' }}>
                <Brain size={24} className="text-gradient" />
              </div>
              <h4 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>Intelligence</h4>
              <p style={{ color: 'var(--text-muted)' }}>Integrating modern AI and GenAI workflows to create smarter apps.</p>
            </Tilt>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="bento-wrapper-small"
          >
            <Tilt tiltMaxAngleX={5} tiltMaxAngleY={5} scale={1.02} transitionSpeed={2500} className="bento-item" style={{ height: '100%' }}>
              <div style={{ padding: '1rem', background: 'rgba(255,255,255,0.03)', borderRadius: 'var(--radius-sm)', width: 'fit-content', marginBottom: '1rem' }}>
                <Lightbulb size={24} className="text-gradient" />
              </div>
              <h4 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>Problem Solving</h4>
              <p style={{ color: 'var(--text-muted)' }}>Strengthening algorithms and optimizing code for peak performance.</p>
            </Tilt>
          </motion.div>

        </div>
      </div>
      <style>{`
        .bento-wrapper { grid-column: span 12; }
        .bento-wrapper-small { grid-column: span 12; }
        @media (min-width: 1024px) {
          .bento-wrapper-small { grid-column: span 4; }
        }
      `}</style>
    </section>
  );
};

export default About;
