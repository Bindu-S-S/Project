import React from 'react';
import Hero from './sections/Hero/Hero';
import About from './sections/About/About';
import Skills from './sections/Skills/Skills';
import Experience from './sections/Experience/Experience';
import Education from './sections/Education/Education';
import Contact from './sections/Contact/Contact';
import './Home.css';

const Home = () => {
  return (
    <div className="home">
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Education />
      <Contact />
    </div>
  );
};

export default Home;
