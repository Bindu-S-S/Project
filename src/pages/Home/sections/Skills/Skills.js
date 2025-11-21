import React from 'react';
import './Skills.css';

const Skills = () => {
  const skillCategories = [
    {
      title: 'WordPress Core',
      skills: [
        'Custom Themes & Child Themes',
        'Gutenberg & Classic Editor',
        'Advanced Custom Fields (ACF)',
        'Hooks, Filters & Shortcodes',
        'WP-Cron & WP-CLI'
      ]
    },
    {
      title: 'E-commerce & LMS',
      skills: [
        'WooCommerce (Products, Checkout, Subscriptions)',
        'LearnDash LMS',
        'Gravity Forms',
        'Uncanny Automator',
        'Elementor & Page Builders',
        'Yoast SEO & RankMath'
      ]
    },
    {
      title: 'Automation & Integrations',
      skills: [
        'Webhooks & REST API',
        'Zapier & Make',
        'Salesforce NPSP Integration',
        'GA4 & Google Tag Manager',
        'UTM Tracking & Analytics',
        'Stripe & PayPal Integration'
      ]
    },
    {
      title: 'Front-end Development',
      skills: [
        'HTML5 & CSS3',
        'JavaScript (ES6+)',
        'React & TypeScript',
        'Responsive Design',
        'WCAG Accessibility',
        'Core Web Vitals Optimization'
      ]
    },
    {
      title: 'Backend & Database',
      skills: [
        'PHP (WordPress APIs)',
        'MySQL (Schema & Indexes)',
        'Security Best Practices',
        'Caching (Object/Page)',
        'Spring Boot & Java',
        'PostgreSQL & Redis'
      ]
    },
    {
      title: 'DevOps & Hosting',
      skills: [
        'cPanel & Hostinger',
        'NGINX & Apache',
        'SSL & DNS Management',
        'Cloudflare & CDN',
        'Git Version Control',
        'Docker & Kubernetes',
        'AWS (ECR, ECS)',
        'CI/CD Pipelines'
      ]
    }
  ];

  return (
    <section id="skills" className="section skills">
      <div className="container">
        <h2 className="section-title">Technical Skills</h2>
        <p className="section-subtitle">
          Comprehensive toolkit for building modern, scalable web solutions
        </p>

        <div className="skills-grid">
          {skillCategories.map((category, index) => (
            <div key={index} className="skill-category">
              <h3 className="category-title">{category.title}</h3>
              <ul className="skills-list">
                {category.skills.map((skill, skillIndex) => (
                  <li key={skillIndex} className="skill-item">
                    <span className="skill-bullet"></span>
                    <span className="skill-name">{skill}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
