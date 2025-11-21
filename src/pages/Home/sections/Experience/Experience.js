import React from 'react';
import { Briefcase, Calendar, MapPin, ExternalLink } from 'lucide-react';
import './Experience.css';

const Experience = () => {
  const experiences = [
    {
      title: 'WordPress Developer',
      company: 'The Paratum Scholars (Parker Dewey)',
      location: 'USA',
      period: 'Oct 2025 – Present',
      projectLink: 'https://theparatumscholars.org',
      projectStatus: 'In Progress',
      highlights: [
        'Led complete site redesign and optimization on Hostinger + WordPress, migrating from Divi to lightweight Block/Elementor framework',
        'Configured staging subdomain, SSL, and secure admin access with structured navigation and responsive templates',
        'Streamlined site architecture and SEO with optimized permalinks, schema, meta tags, and sitemaps',
        'Integrated GA4 + Google Tag Manager for engagement tracking and analytics',
        'Collaborated with stakeholders on design consistency and sustainable site management'
      ],
      tech: ['WordPress', 'Elementor', 'Gutenberg', 'GA4', 'GTM', 'Yoast SEO', 'Hostinger', 'SSL']
    },
    {
      title: 'Research Assistant (Web Tooling)',
      company: 'University of Maryland, Baltimore County',
      location: 'USA',
      period: 'Oct 2025 – Present',
      highlights: [
        'Conduct research across full-stack web development, cloud computing, and data analytics',
        'Support end-to-end experimentation designing, implementing, and testing research software components',
        'Handle datasets with confidentiality and privacy requirements enforcing data minimization'
      ],
      tech: ['Java', 'Spring Boot', 'React', 'TypeScript', 'PostgreSQL', 'Redis', 'Docker', 'AWS', 'Kubernetes']
    },
    {
      title: 'WordPress & LMS Developer',
      company: 'Shifting TechMindset (Taproot Foundation)',
      location: 'USA',
      period: 'Jul 2025 – Present',
      projectLink: 'https://techmindset.org',
      projectStatus: 'Live',
      highlights: [
        'Built custom themes/child themes with Gutenberg + ACF ensuring accessible, responsive layouts',
        'Optimized performance & SEO: Core Web Vitals, image compression, caching, Cloudflare/CDN',
        'Implemented GA4/GTM tracking with UTM attribution and events for KPI dashboards',
        'Automated forms → LMS/e-com via Gravity Forms + Uncanny Automator/Zapier reducing drop-offs by 30%',
        'Developed AI-powered chatbot using Tidio for 24/7 support and lead capture'
      ],
      tech: ['WordPress', 'Gutenberg', 'ACF', 'Gravity Forms', 'Uncanny Automator', 'Zapier', 'Tidio', 'GA4', 'GTM']
    },
    {
      title: 'WooCommerce Optimization',
      company: 'Chef Clinic / Dr. John La Puma',
      location: 'USA',
      period: 'Jul 2024 – Jul 2025',
      projectLink: 'https://www.drjohnlapuma.com',
      projectStatus: 'Live',
      highlights: [
        'Tuned WooCommerce catalog, checkout, and trust UI improving conversion and reducing friction',
        'Added GA4 e-commerce events via GTM for clean analytics',
        'Introduced CDN, image optimization, and caching improving Core Web Vitals',
        'Implemented Stripe/PayPal with SCA-ready flows and webhook-based order status sync',
        'Set up upsell/cross-sell rules and abandoned-cart email automations increasing AOV'
      ],
      tech: ['WordPress', 'WooCommerce', 'Stripe', 'PayPal', 'GA4', 'GTM', 'CDN', 'Mailchimp']
    },
    {
      title: 'Application Development Associate',
      company: 'Accenture Solutions Pvt. Ltd.',
      location: 'India',
      period: 'Oct 2021 – Jul 2023',
      highlights: [
        'Collaborated with cross-functional teams on web feature delivery',
        'Practiced version control (Git), code reviews, and incremental releases',
        'Built WordPress utilities and admin views with custom post types and ACF'
      ],
      tech: ['WordPress', 'PHP', 'HTML5', 'CSS3', 'JavaScript', 'Git', 'Bitbucket', 'Jira']
    }
  ];

  return (
    <section id="experience" className="section experience">
      <div className="container">
        <h2 className="section-title">Work Experience</h2>
        <p className="section-subtitle">
          Professional journey building exceptional web solutions
        </p>

        <div className="timeline">
          {experiences.map((exp, index) => (
            <div key={index} className="timeline-item">
              <div className="timeline-marker"></div>
              <div className="timeline-content">
                <div className="experience-header">
                  <div className="experience-title-wrapper">
                    <h3 className="experience-title">{exp.title}</h3>
                    <p className="experience-company">{exp.company}</p>
                    {exp.projectLink && (
                      <a 
                        href={exp.projectLink} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="project-link"
                      >
                        <ExternalLink size={16} />
                        <span>View Live Project</span>
                        <span className={`project-status ${exp.projectStatus.toLowerCase().replace(' ', '-')}`}>
                          {exp.projectStatus}
                        </span>
                      </a>
                    )}
                  </div>
                  <div className="experience-meta">
                    <div className="meta-item">
                      <Calendar size={16} />
                      <span>{exp.period}</span>
                    </div>
                    <div className="meta-item">
                      <MapPin size={16} />
                      <span>{exp.location}</span>
                    </div>
                  </div>
                </div>

                <ul className="highlights-list">
                  {exp.highlights.map((highlight, hIndex) => (
                    <li key={hIndex} className="highlight-item">{highlight}</li>
                  ))}
                </ul>

                <div className="tech-stack">
                  {exp.tech.map((tech, tIndex) => (
                    <span key={tIndex} className="tech-badge">{tech}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;