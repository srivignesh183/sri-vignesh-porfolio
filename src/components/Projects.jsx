import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, X, Maximize2 } from 'lucide-react';
import { Github } from './Icons';
import Tilt from 'react-parallax-tilt';

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const [filter, setFilter] = useState('All');

  const projects = [
    {
      id: 1,
      title: "Trip Mate",
      category: "Full Stack",
      shortDesc: "Architected a scalable travel platform serving dynamic itineraries and interactive maps.",
      problem: "Users needed a centralized, real-time platform to manage complex multi-destination travel plans collaboratively.",
      solution: "Developed a full-stack SPA utilizing React and Node.js, integrating Mapbox for real-time visualization and MongoDB for scalable document storage.",
      features: ["Interactive route mapping", "Real-time itinerary sync", "Collaborative trip management", "AI-assisted destination recommendations"],
      tech: ["React", "Node.js", "Express", "MongoDB", "AI APIs"],
      role: "Lead Full Stack Developer",
      impact: "Reduced itinerary planning time by 40%. Scaled to handle concurrent user sessions seamlessly.",
      learned: "Deepened knowledge of state management in React and spatial data querying in MongoDB.",
      github: "PROJECT_GITHUB_URL",
      demo: "PROJECT_DEMO_URL",
      featured: true
    },
    {
      id: 2,
      title: "EventMaster",
      category: "Full Stack",
      shortDesc: "Engineered an event management system capable of processing high-volume ticket registrations.",
      problem: "Existing solutions were bloated and slow, leading to poor conversion rates during event registration.",
      solution: "Built a lightweight, highly-optimized React frontend backed by a robust PostgreSQL database to ensure transactional integrity during high-load ticketing.",
      features: ["JWT Authentication", "Role-based access control", "QR Code ticket generation", "Real-time capacity tracking"],
      tech: ["React", "Node.js", "PostgreSQL", "Express"],
      role: "Full Stack Developer",
      impact: "Handled 1000+ mock concurrent registrations with zero data loss. Decreased load times by 2.5s.",
      learned: "Mastered PostgreSQL transaction management and JWT security practices.",
      github: "PROJECT_GITHUB_URL",
      demo: "PROJECT_DEMO_URL",
      featured: true
    },
    {
      id: 3,
      title: "Inclusive Education Platform",
      category: "AI",
      shortDesc: "Designed an accessibility-first learning platform utilizing Web Speech APIs and AI personalization.",
      problem: "Digital learning platforms often exclude neurodivergent students or those with visual/motor impairments.",
      solution: "Integrated advanced voice recognition and text-to-speech to create a completely hands-free, personalized learning environment.",
      features: ["Voice-controlled navigation", "Dynamic TTS engine", "Focus-mode UI", "Custom learning paths"],
      tech: ["React", "Web Speech API", "OpenAI API"],
      role: "Frontend & AI Integration",
      impact: "Demonstrated a 60% improvement in accessibility compliance scores (WCAG).",
      learned: "Gained significant experience with browser-native APIs and accessibility (a11y) standards.",
      github: "PROJECT_GITHUB_URL",
      demo: "PROJECT_DEMO_URL",
      featured: true
    },
    {
      id: 4,
      title: "Contextual Career Profiling",
      category: "AI",
      shortDesc: "Developed a machine learning model to parse resumes and map skills to market demands.",
      problem: "Generic career advice fails to account for nuanced, overlapping skill sets.",
      solution: "Utilized NLP techniques to extract contextual meaning from user profiles and recommend non-obvious career pivots.",
      features: ["Resume parsing", "Semantic skill matching", "Market trend analysis"],
      tech: ["Python", "NLP", "React"],
      role: "AI Developer",
      impact: "Achieved 85% accuracy in semantic skill mapping against a dataset of 500+ profiles.",
      learned: "Advanced my understanding of Natural Language Processing and data pipeline architecture.",
      github: "PROJECT_GITHUB_URL",
      demo: "PROJECT_DEMO_URL",
      featured: false
    }
  ];

  const categories = ['All', 'Full Stack', 'AI', 'Frontend'];
  
  const filteredProjects = projects.filter(p => filter === 'All' || p.category === filter);

  return (
    <section id="projects">
      <div className="container">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '2rem', marginBottom: '3rem' }}>
          <h2>Featured Work</h2>
          
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            {categories.map(cat => (
              <button 
                key={cat}
                onClick={() => setFilter(cat)}
                style={{ 
                  padding: '0.5rem 1rem', 
                  borderRadius: 'var(--radius-sm)', 
                  background: filter === cat ? 'var(--text-primary)' : 'rgba(255,255,255,0.05)',
                  color: filter === cat ? 'var(--bg-primary)' : 'var(--text-secondary)',
                  border: '1px solid',
                  borderColor: filter === cat ? 'transparent' : 'var(--border-color)',
                  fontSize: '0.9rem',
                  fontWeight: 500,
                  transition: 'all 0.3s ease',
                  cursor: 'none'
                }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
        
        {/* Projects Grid */}
        <motion.div layout style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '2rem' }}>
          <AnimatePresence>
            {filteredProjects.map((project, idx) => (
              <motion.div 
                layout
                key={project.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                onClick={() => setSelectedProject(project)}
                style={{ cursor: 'none' }}
              >
                <Tilt tiltMaxAngleX={5} tiltMaxAngleY={5} scale={1.02} transitionSpeed={2000} className="card" style={{ height: '100%', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div>
                      <span style={{ fontSize: '0.75rem', color: 'var(--accent-primary)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                        {project.category}
                      </span>
                      <h3 style={{ fontSize: '1.6rem', marginTop: '0.5rem' }}>{project.title}</h3>
                    </div>
                    <div style={{ padding: '0.5rem', background: 'rgba(255,255,255,0.05)', borderRadius: '50%' }}>
                      <Maximize2 size={18} color="var(--text-secondary)" />
                    </div>
                  </div>
                  
                  <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', flex: 1 }}>{project.shortDesc}</p>
                  
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: 'auto' }}>
                    {project.tech.map(tech => (
                      <span key={tech} style={{ fontSize: '0.75rem', padding: '0.3rem 0.6rem', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-sm)' }}>
                        {tech}
                      </span>
                    ))}
                  </div>
                </Tilt>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Project Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div style={{ position: 'fixed', inset: 0, zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(8px)' }}
              onClick={() => setSelectedProject(null)}
            />
            
            <motion.div 
              initial={{ opacity: 0, y: 50, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              className="card"
              style={{ position: 'relative', width: '100%', maxWidth: '800px', maxHeight: '90vh', overflowY: 'auto', background: 'var(--bg-secondary)', padding: '0', cursor: 'auto' }}
            >
              <div style={{ position: 'sticky', top: 0, display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.5rem', background: 'var(--bg-secondary)', borderBottom: '1px solid var(--border-color)', zIndex: 10 }}>
                <h3 style={{ fontSize: '1.5rem', margin: 0 }}>{selectedProject.title}</h3>
                <button onClick={() => setSelectedProject(null)} style={{ background: 'none', border: 'none', color: 'var(--text-primary)', cursor: 'pointer', padding: '0.5rem' }}>
                  <X size={24} />
                </button>
              </div>
              
              <div style={{ padding: '2rem' }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', marginBottom: '2.5rem' }}>
                  <a href={selectedProject.github} target="_blank" rel="noopener noreferrer" className="btn btn-outline" style={{ padding: '0.5rem 1rem', fontSize: '0.85rem', cursor: 'none' }}>
                    <Github size={16} /> GitHub Repo
                  </a>
                  <a href={selectedProject.demo} target="_blank" rel="noopener noreferrer" className="btn btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.85rem', cursor: 'none' }}>
                    <ExternalLink size={16} /> Live Application
                  </a>
                </div>

                <div style={{ display: 'grid', gap: '2.5rem' }}>
                  
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
                    <div>
                      <h4 style={{ color: 'var(--accent-primary)', marginBottom: '0.5rem', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>The Challenge</h4>
                      <p style={{ color: 'var(--text-secondary)' }}>{selectedProject.problem}</p>
                    </div>
                    <div>
                      <h4 style={{ color: 'var(--accent-primary)', marginBottom: '0.5rem', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>The Architecture</h4>
                      <p style={{ color: 'var(--text-secondary)' }}>{selectedProject.solution}</p>
                    </div>
                  </div>

                  <div style={{ padding: '1.5rem', background: 'rgba(255,255,255,0.02)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
                     <h4 style={{ color: 'var(--text-primary)', marginBottom: '0.5rem', fontSize: '1.1rem' }}>Impact & Results</h4>
                     <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>{selectedProject.impact}</p>
                  </div>

                  <div>
                    <h4 style={{ color: 'var(--text-primary)', marginBottom: '1rem', fontSize: '1.1rem' }}>Key Features</h4>
                    <ul style={{ listStyleType: 'none', padding: 0, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '0.8rem' }}>
                      {selectedProject.features.map((feature, i) => (
                        <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)' }}>
                           <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--accent-primary)' }}></div>
                           {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 style={{ color: 'var(--text-primary)', marginBottom: '1rem', fontSize: '1.1rem' }}>Technology Stack</h4>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                      {selectedProject.tech.map(tech => (
                        <span key={tech} style={{ fontSize: '0.85rem', padding: '0.4rem 0.8rem', background: 'rgba(255,255,255,0.05)', borderRadius: 'var(--radius-sm)' }}>
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projects;
