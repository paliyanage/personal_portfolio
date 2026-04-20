import React from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { Award, Shield, BookOpen, Terminal } from 'lucide-react';

const About = () => {
  const { ref, inView } = useScrollAnimation();

  return (
    <section id="about" className="section" ref={ref}>
      <div className="container">
        <h2 className="section-title">About <span className="gradient-text">Me</span></h2>
        
        <div className={`about-grid animate-on-scroll ${inView ? 'is-visible' : ''}`}>
          <div className="glass-card">
            <div className="about-text">
              <p>
                I am an energetic graduate with a BSc (Hons) in Computer Security (Second Class Honours) from Plymouth University. My passion lies in securing digital assets and ensuring organizations maintain a robust security posture against emerging threats.
              </p>
              <p>
                My professional journey involves hands-on experience in Governance, Risk, and Compliance (GRC), vulnerability assessments, and incident response. I specialize in conducting thorough IT audits, developing comprehensive security policies, and implementing effective risk management frameworks.
              </p>
            </div>
            
            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-number gradient-text">GRC</div>
                <div className="stat-label">Governance & Risk</div>
              </div>
              <div className="stat-card">
                <div className="stat-number gradient-text">VAPT</div>
                <div className="stat-label">Vuln Assessments</div>
              </div>
            </div>
          </div>
          
          <div className="about-cards-container">
            <div className="stats-grid" style={{ marginTop: 0 }}>
              <div className="glass-card" style={{ padding: '1.5rem', textAlign: 'center' }}>
                <Shield size={40} className="gradient-text" style={{ margin: '0 auto 1rem' }} />
                <h3 style={{ marginBottom: '0.5rem' }}>Security Policies</h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Developing robust frameworks</p>
              </div>
              <div className="glass-card" style={{ padding: '1.5rem', textAlign: 'center' }}>
                <Terminal size={40} className="gradient-text" style={{ margin: '0 auto 1rem' }} />
                <h3 style={{ marginBottom: '0.5rem' }}>IT Auditing</h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Comprehensive ITGC reviews</p>
              </div>
              <div className="glass-card" style={{ padding: '1.5rem', textAlign: 'center' }}>
                <Award size={40} className="gradient-text" style={{ margin: '0 auto 1rem' }} />
                <h3 style={{ marginBottom: '0.5rem' }}>BSc (Hons)</h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Computer Security</p>
              </div>
              <div className="glass-card" style={{ padding: '1.5rem', textAlign: 'center' }}>
                <BookOpen size={40} className="gradient-text" style={{ margin: '0 auto 1rem' }} />
                <h3 style={{ marginBottom: '0.5rem' }}>Continuous</h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Learning & Growth</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
