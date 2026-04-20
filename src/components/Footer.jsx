import React from 'react';
import { Globe, Code, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-logo">
          Adithya<span className="logo-dot" style={{ color: 'var(--accent-primary)' }}>.</span>
        </div>
        
        <div className="footer-socials">
          <a href="https://www.linkedin.com/in/pasinduadithyaliyanage/" target="_blank" rel="noreferrer" className="social-icon">
            <Globe size={20} />
          </a>
          <a href="mailto:liyanagepasindu326@gmail.com" className="social-icon">
            <Mail size={20} />
          </a>
          <a href="#" className="social-icon">
            <Code size={20} />
          </a>
        </div>
        
        <p className="footer-bottom">
          &copy; {new Date().getFullYear()} Pasindu Adithya Liyanage. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
