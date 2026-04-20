import React from 'react';
import { ArrowRight, Download, Globe, Code, Mail } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const Hero = () => {
  const { ref, inView } = useScrollAnimation();

  return (
    <section id="home" className="hero" ref={ref}>
      <div className="hero-bg"></div>
      <div className="container hero-content">
        <div className={`hero-text-content animate-on-scroll ${inView ? 'is-visible' : ''}`}>
          <div className="hero-badge">
            <span className="hero-badge-dot"></span>
            Available for new opportunities
          </div>
          <h1 className="hero-title">
            Hi, I'm <span className="gradient-text">Pasindu Adithya</span>
          </h1>
          <h2 className="hero-subtitle">
            Information Security Analyst
          </h2>
          <p className="hero-desc">
            A passionate Computer Security professional with expertise in GRC, vulnerability assessments, and incident response. Dedicated to building secure digital ecosystems and mitigating cyber risks.
          </p>
          
          <div className="hero-actions">
            <a href="#contact" className="btn btn-primary">
              Let's Talk <ArrowRight size={18} />
            </a>
            <a href="/cv.md" download="Pasindu_Adithya_CV" className="btn btn-secondary" style={{ display: 'none' }}>
              Download CV <Download size={18} />
            </a>
          </div>

          <div className="hero-socials">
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
        </div>

        <div className={`hero-image-wrapper animate-on-scroll delay-200 ${inView ? 'is-visible' : ''}`}>
          <img 
            src="./media/home_image.png" 
            alt="Pasindu Adithya" 
            className="hero-image"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
