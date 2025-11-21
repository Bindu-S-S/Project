import React from 'react';
import { GraduationCap, Calendar, MapPin } from 'lucide-react';
import './Education.css';

const Education = () => {
  const education = [
    {
      degree: 'Master of Science',
      field: 'Computer Software Engineering',
      institution: 'University of Maryland, Baltimore County (UMBC)',
      location: 'Baltimore, MD',
      //period: 'Aug 2023 – May 2025,
      status: 'Completed',
      description: 'Specializing in software engineering with focus on web technologies, cloud computing, and system architecture.'
    },
    {
      degree: 'Bachelor of Technology',
      field: 'Computer Science & Engineering',
      institution: 'Gayatri Vidya Parishad College of Engineering',
      location: 'Visakhapatnam, India',
      //period: 'May 2017 – Jun 2021',
      status: 'Completed',
      description: 'Comprehensive foundation in computer science fundamentals, algorithms, and software development.'
    }
  ];

  return (
    <section id="education" className="section education">
      <div className="container">
        <h2 className="section-title">Education</h2>
        <p className="section-subtitle">
          Academic background in computer science and software engineering
        </p>

        <div className="education-grid">
          {education.map((edu, index) => (
            <div key={index} className="education-card">
              <div className="education-icon">
                <GraduationCap size={32} />
              </div>
              
              <div className="education-content">
                <div className="education-badge">
                  <span className={`status-badge ${edu.status.toLowerCase()}`}>
                    {edu.status}
                  </span>
                </div>

                <h3 className="education-degree">{edu.degree}</h3>
                <h4 className="education-field">{edu.field}</h4>
                <p className="education-institution">{edu.institution}</p>

                <div className="education-meta">
                  <div className="meta-item">
                    <Calendar size={16} />
                    <span>{edu.period}</span>
                  </div>
                  <div className="meta-item">
                    <MapPin size={16} />
                    <span>{edu.location}</span>
                  </div>
                </div>

                <p className="education-description">{edu.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
