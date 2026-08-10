import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" style={{ minHeight: '90vh', display: 'flex', alignItems: 'center', position: 'relative', overflow: 'hidden' }}>
      <div className="bg-gradient-glow"></div>
      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div style={{ display: 'flex', flexWrap: 'wrap-reverse', alignItems: 'center', gap: '4rem', justifyContent: 'space-between' }}>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            style={{ flex: '1 1 500px' }}
          >
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1rem', background: 'rgba(255,255,255,0.05)', borderRadius: 'var(--radius-lg)', marginBottom: '1.5rem', border: '1px solid var(--border-color)', fontSize: '0.85rem' }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#10b981', display: 'inline-block' }}></span>
              Open to internships & opportunities
            </div>
            
            <h1 style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)', marginBottom: '1rem', letterSpacing: '-0.02em' }}>
              Hi, I'm Sri Vignesh S.
            </h1>
            
            <h2 style={{ fontSize: 'clamp(1.5rem, 3vw, 2.5rem)', background: 'none', color: 'var(--text-secondary)', marginBottom: '1.5rem', maxWidth: '800px', fontWeight: 600, WebkitTextFillColor: 'initial' }}>
              I build software, explore AI, and turn <span className="text-gradient-animated">ideas into real products</span>.
            </h2>
            
            <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)', maxWidth: '600px', marginBottom: '2.5rem' }}>
              3rd-year engineering student passionate about Full-Stack Development, Java, Artificial Intelligence and Generative AI. I enjoy building practical applications, solving programming problems and continuously exploring modern technologies.
            </p>
            
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center' }}>
              <a href="#projects" className="btn btn-primary">
                View My Projects <ArrowRight size={18} />
              </a>
              <a href="https://drive.google.com/file/d/1IQbX30STAq7aRSyPusI1WJdQF02Ji78H/view?usp=drivesdk" target="_blank" rel="noopener noreferrer" className="btn btn-outline">
                <Download size={18} /> Download Resume
              </a>
              <a href="#contact" style={{ marginLeft: '1rem', fontWeight: 500, fontSize: '0.95rem' }} className="text-gradient">
                Let's Connect →
              </a>
            </div>
          </motion.div>

          {/* Profile Photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: -5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            style={{ flex: '1 1 300px', display: 'flex', justifyContent: 'center' }}
          >
            <div style={{ 
              position: 'relative', 
              width: 'clamp(280px, 30vw, 400px)', 
              aspectRatio: '3/4',
              borderRadius: 'var(--radius-lg)',
              padding: '1rem',
              background: 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.02) 100%)',
              border: '1px solid var(--border-color)',
              transform: 'rotate(2deg)',
              boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)'
            }}>
              <div style={{ position: 'absolute', inset: 0, background: 'var(--accent-primary)', opacity: 0.15, filter: 'blur(80px)', zIndex: -1 }}></div>
              <img 
                src="/profile.jpg" 
                alt="Sri Vignesh S" 
                style={{ 
                  width: '100%', 
                  height: '100%', 
                  objectFit: 'cover', 
                  borderRadius: 'calc(var(--radius-lg) - 0.5rem)' 
                }} 
              />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
