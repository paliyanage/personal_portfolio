import React from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { CheckCircle } from 'lucide-react';

const Skills = () => {
  const { ref, inView } = useScrollAnimation();

  const skillCategories = [
    {
      title: 'Cybersecurity Core',
      skills: ['Governance, Risk & Compliance (GRC)', 'Vulnerability Assessments', 'Incident Response', 'Security Architectures & Cryptography', 'Ethical Hacking']
    },
    {
      title: 'Auditing & Management',
      skills: ['IT General Controls (ITGC)', 'Risk Management Frameworks', 'Security Policies Development', 'IT Auditing', 'Gap Analysis']
    },
    {
      title: 'Technical Skills',
      skills: ['Python', 'ReactJS', 'FastAPI', 'Port Scanning', 'DNS Lookup', 'Network Security']
    }
  ];

  return (
    <section id="skills" className="section" ref={ref} style={{ backgroundColor: 'var(--bg-secondary)' }}>
      <div className="container">
        <h2 className="section-title">Core <span className="gradient-text">Skills</span></h2>
        
        <div className={`skills-container animate-on-scroll delay-100 ${inView ? 'is-visible' : ''}`}>
          {skillCategories.map((category, index) => (
            <div className="glass-card" key={index}>
              <div className="skill-category">
                <h3 className="skill-category-title">
                  {category.title}
                </h3>
                <div className="skill-list">
                  {category.skills.map((skill, i) => (
                    <div className="skill-tag" key={i}>
                      <CheckCircle size={16} className="gradient-text" />
                      {skill}
                    </div>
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

export default Skills;
