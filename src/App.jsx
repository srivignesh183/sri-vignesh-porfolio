import React from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Journey from './components/Journey';
import Education from './components/Education';
import Activities from './components/Activities';
import Philosophy from './components/Philosophy';
import PersonalBrand from './components/PersonalBrand';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { CustomCursor } from './components/CustomCursor';
import AnimatedBackground from './components/AnimatedBackground';

function App() {
  return (
    <div className="app-container">
      <CustomCursor />
      <AnimatedBackground />
      <div className="noise-overlay"></div>
      <Navigation />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Journey />
        <Education />
        <Activities />
        <Philosophy />
        <PersonalBrand />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
