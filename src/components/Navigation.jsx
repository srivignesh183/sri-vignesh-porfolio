import React, { useState } from 'react';
import { Menu, X, FileText } from 'lucide-react';
import { Github, Linkedin } from './Icons';
import { motion } from 'framer-motion';

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Journey', href: '#journey' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className="glass-panel" style={{ position: 'sticky', top: 0, zIndex: 100, padding: '1rem 0' }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <a href="#home" style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-primary)' }}>
          SV
        </a>

        {/* Desktop Nav */}
        <div style={{ display: 'none' }} className="desktop-nav">
          <ul style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
            {navLinks.map((link) => (
              <li key={link.name}>
                <a href={link.href} style={{ fontSize: '0.95rem', fontWeight: 500 }}>{link.name}</a>
              </li>
            ))}
          </ul>
        </div>

        {/* Desktop Social/Actions */}
        <div style={{ display: 'none', gap: '1rem', alignItems: 'center' }} className="desktop-actions">
          <a href="https://github.com/srivignesh183" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
            <Github size={20} />
          </a>
          <a href="https://www.linkedin.com/in/sri-vignesh-s-b33a94333/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            <Linkedin size={20} />
          </a>
          <a href="https://drive.google.com/file/d/1IQbX30STAq7aRSyPusI1WJdQF02Ji78H/view?usp=drivesdk" target="_blank" rel="noopener noreferrer" className="btn btn-outline" style={{ padding: '0.5rem 1rem' }}>
            <FileText size={16} /> Resume
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button className="mobile-toggle" style={{ display: 'block', background: 'none', color: 'inherit' }} onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mobile-nav" 
          style={{ padding: '1rem 2rem', background: 'var(--bg-secondary)', borderBottom: '1px solid var(--border-color)' }}
        >
          <ul style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {navLinks.map((link) => (
              <li key={link.name}>
                <a href={link.href} onClick={() => setIsOpen(false)} style={{ display: 'block', padding: '0.5rem 0' }}>{link.name}</a>
              </li>
            ))}
            <li style={{ display: 'flex', gap: '1rem', marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid var(--border-color)' }}>
               <a href="https://github.com/srivignesh183" target="_blank" rel="noopener noreferrer"><Github size={20} /></a>
               <a href="https://www.linkedin.com/in/sri-vignesh-s-b33a94333/" target="_blank" rel="noopener noreferrer"><Linkedin size={20} /></a>
               <a href="https://drive.google.com/file/d/1IQbX30STAq7aRSyPusI1WJdQF02Ji78H/view?usp=drivesdk" target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><FileText size={16} /> Resume</a>
            </li>
          </ul>
        </motion.div>
      )}

      <style>{`
        @media (min-width: 768px) {
          .desktop-nav { display: block !important; }
          .desktop-actions { display: flex !important; }
          .mobile-toggle { display: none !important; }
        }
      `}</style>
    </nav>
  );
};

export default Navigation;
