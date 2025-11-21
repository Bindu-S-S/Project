import React from 'react';
import { FaLinkedin, FaGithub } from 'react-icons/fa';
import { MdEmail, MdLocationOn, MdArrowUpward } from 'react-icons/md';
import './Footer.css';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3 className="footer-title">Bindu Yerramsetti</h3>
            <p className="footer-description">
              WordPress Developer specializing in high-quality sites, e-commerce, and LMS experiences.
            </p>
          </div>

          <div className="footer-section">
            <h4 className="footer-heading">Contact</h4>
            <div className="footer-links">
              <a href="mailto:yerramsettibindu19@gmail.com" className="footer-link">
                <MdEmail size={18} />
                <span>yerramsettibindu19@gmail.com</span>
              </a>
              <div className="footer-link">
                <MdLocationOn size={18} />
                <span>Baltimore, MD</span>
              </div>
            </div>
          </div>

          <div className="footer-section">
            <h4 className="footer-heading">Connect</h4>
            <div className="social-links">
              <a
                href="https://www.linkedin.com/in/bindu-sai-shivani/"
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
                aria-label="LinkedIn"
              >
                <FaLinkedin size={24} />
              </a>
              <a
                href="https://github.com/Bindu-S-S"
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
                aria-label="GitHub"
              >
                <FaGithub size={24} />
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copyright">
            &copy; {new Date().getFullYear()} Bindu Yerramsetti. All rights reserved.
          </p>
          <button onClick={scrollToTop} className="scroll-top" aria-label="Scroll to top">
            <MdArrowUpward size={20} />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;