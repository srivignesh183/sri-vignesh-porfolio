import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Code2, Rocket } from 'lucide-react';

const Activities = () => {
  const activities = [
    {
      icon: <Trophy size={28} className="text-gradient" />,
      title: "Hackathons",
      description: "Exploring real-world problem statements, developing solutions and presenting technology-driven ideas."
    },
    {
      icon: <Rocket size={28} className="text-gradient" />,
      title: "Project Development",
      description: "Building academic and personal projects across Full Stack, Java and AI."
    },
    {
      icon: <Code2 size={28} className="text-gradient" />,
      title: "Coding Practice",
      description: "Strengthening programming and problem-solving skills through algorithmic challenges."
    }
  ];

  return (
    <section id="activities" style={{ background: 'var(--bg-secondary)' }}>
      <div className="container">
        <h2>Hackathons & Activities</h2>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', marginTop: '3rem' }}>
          {activities.map((item, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="card"
              style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', padding: '3rem 2rem' }}
            >
              <div style={{ padding: '1.5rem', background: 'rgba(255,255,255,0.03)', borderRadius: '50%', marginBottom: '1.5rem' }}>
                {item.icon}
              </div>
              <h3 style={{ fontSize: '1.3rem', marginBottom: '1rem' }}>{item.title}</h3>
              <p style={{ color: 'var(--text-secondary)' }}>{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Activities;
