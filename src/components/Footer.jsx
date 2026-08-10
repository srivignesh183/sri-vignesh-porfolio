import React from 'react';
import { Mail, FileText } from 'lucide-react';
import { Github, Linkedin } from './Icons';

const Footer = () => {
  return (
    <footer style={{ padding: '3rem 0', background: 'var(--bg-primary)', borderTop: '1px solid var(--border-color)' }}>
      <div className="container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2rem' }}>
        
        <div style={{ textAlign: 'center' }}>
          <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Sri Vignesh S</h3>
          <p style={{ color: 'var(--text-secondary)' }}>Student Developer • Full Stack • Java • AI</p>
        </div>
        
        <div style={{ display: 'flex', gap: '1.5rem' }}>
          <a href="https://github.com/srivignesh183" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-muted)' }} aria-label="GitHub">
            <Github size={20} />
          </a>
          <a href="https://www.linkedin.com/in/sri-vignesh-s-b33a94333/" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-muted)' }} aria-label="LinkedIn">
            <Linkedin size={20} />
          </a>
          <a href="mailto:srivignesh.s2024cce@sece.ac.in" style={{ color: 'var(--text-muted)' }} aria-label="Email">
            <Mail size={20} />
          </a>
          <a href="https://drive.google.com/file/d/1IQbX30STAq7aRSyPusI1WJdQF02Ji78H/view?usp=drivesdk" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-muted)' }} aria-label="Resume">
            <FileText size={20} />
          </a>
        </div>
        
        <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem', textAlign: 'center' }}>
          © {new Date().getFullYear()} Sri Vignesh S. All rights reserved.
        </div>
        
      </div>
    </footer>
  );
};

export default Footer;
