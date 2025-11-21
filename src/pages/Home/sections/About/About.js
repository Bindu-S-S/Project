import React from 'react';
import { Code, Zap, Shield, TrendingUp } from 'lucide-react';
import './About.css';

const About = () => {
  const highlights = [
    {
      icon: <Code size={24} />,
      title: 'Full-Cycle Development',
      description: 'From scoping and implementation to performance optimization and client handoff'
    },
    {
      icon: <Zap size={24} />,
      title: 'Performance & SEO',
      description: 'Core Web Vitals optimization, GA4/GTM tracking, and search engine visibility'
    },
    {
      icon: <Shield size={24} />,
      title: 'Security First',
      description: 'Hardened security practices, role management, and safe deployment strategies'
    },
    {
      icon: <TrendingUp size={24} />,
      title: 'Automation Expert',
      description: 'Streamlined workflows with Gravity Forms, Uncanny Automator, and Zapier'
    }
  ];

  return (
    <section id="about" className="section about">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        <p className="section-subtitle">
          WordPress developer passionate about creating exceptional web experiences
        </p>

        <div className="about-content">
          <div className="about-text">
            <p className="about-paragraph">
              I'm a WordPress developer focused on building high-quality websites, e-commerce solutions, 
              and learning management systems. With expertise in custom themes, WooCommerce, LearnDash, 
              and modern automation tools, I deliver solutions that are accessible, fast, and trackable.
            </p>
            <p className="about-paragraph">
              Currently pursuing my Master's in Computer Software Engineering at UMBC while working as 
              a Research Assistant and WordPress Developer. I combine technical excellence with practical 
              business understanding to create sites that not only look great but perform exceptionally.
            </p>
            <p className="about-paragraph">
              My approach involves owning the full development lifecycle—from initial scoping and 
              implementation through performance hardening, security optimization, and comprehensive 
              client handoff documentation.
            </p>
          </div>

          <div className="highlights-grid">
            {highlights.map((highlight, index) => (
              <div key={index} className="highlight-card">
                <div className="highlight-icon">{highlight.icon}</div>
                <h3 className="highlight-title">{highlight.title}</h3>
                <p className="highlight-description">{highlight.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
