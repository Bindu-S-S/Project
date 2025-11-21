import React from 'react';
import { Mail, MapPin, Download, ArrowRight } from 'lucide-react';
import './Hero.css';

const Hero = () => {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="hero">
      <div className="hero-background">
        <div className="hero-gradient"></div>
      </div>
      <div className="container hero-container">
        <div className="hero-content">
          <div className="hero-badge">
            <span className="badge-dot"></span>
            <span>Available for Opportunities</span>
          </div>
          
          <h1 className="hero-title">
            Hi, I'm <span className="hero-name">Bindu Sai Shivani Yerramsetti</span>
          </h1>
          
          <h2 className="hero-subtitle">WordPress Developer & Full-Stack Engineer</h2>
          
          <p className="hero-description">
            I build accessible, fast, and trackable WordPress sites with custom themes, 
            WooCommerce, LearnDash, and modern automation. From scoping to deployment, 
            I deliver high-quality solutions focused on performance, security, and user experience.
          </p>

          <div className="hero-info">
            <div className="info-item">
              <MapPin size={18} />
              <span>Baltimore, MD</span>
            </div>
            <div className="info-item">
              <Mail size={18} />
              <a href="mailto:yerramsettibindu19@gmail.com">yerramsettibindu19@gmail.com</a>
            </div>
          </div>

          <div className="hero-actions">
            <button onClick={scrollToContact} className="btn btn-primary">
              Get In Touch
              <ArrowRight size={18} />
            </button>
            <a href="https://drive.google.com/file/d/1Et-F-j4rwbfkM06k7IlsPqLW7ERFoapw/view?usp=drive_link" download="Bindu_Yerramsetti_Resume.pdf" className="btn btn-secondary">
              <Download size={18} />
              Download Resume
            </a>
          </div>
        </div>

        <div className="hero-image">
          <div className="image-placeholder">
            <div className="placeholder-content">
              <div className="placeholder-icon">BSS</div>
              <p className="placeholder-text">WordPress Developer</p>
            </div>
          </div>
        </div>
      </div>

      <div className="hero-scroll">
        <div className="scroll-indicator">
          <span className="scroll-line"></span>
        </div>
      </div>
    </section>
  );
};

export default Hero;