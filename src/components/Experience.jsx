import React from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { Briefcase } from 'lucide-react';

const Experience = () => {
  const { ref, inView } = useScrollAnimation();

  const experiences = [
    {
      date: 'May 2025 - Present', // Note: User's CV says May 2025, adjusting based on input
      title: 'Information Security Analyst Intern',
      company: 'Sri Lanka CERT | CC',
      description: [
        'Contributed to IT General Controls (ITGC) reviews by directly engaging with IT personnel in public sector organizations to evaluate security controls and practices.',
        'Assisted in conducting national-level cybersecurity risk assessments to identify critical infrastructure vulnerabilities.',
        'Developed risk management documentation, including security audit reports and regulatory compliance materials.',
        'Supported IT audit processes by reviewing security controls, SLAs, NDAs, and internal cybersecurity policies for compliance and risk exposure.',
        'Performed comprehensive gap analysis on organizational policies and procedures to identify compliance and security deficiencies.',
        'Conducted vulnerability assessments on systems and infrastructure to detect security weaknesses and recommend remediation actions.'
      ]
    }
  ];

  return (
    <section id="experience" className="section" ref={ref} style={{ backgroundColor: 'var(--bg-secondary)' }}>
      <div className="container">
        <h2 className="section-title">Work <span className="gradient-text">Experience</span></h2>
        
        <div className={`timeline animate-on-scroll ${inView ? 'is-visible' : ''}`}>
          {experiences.map((exp, index) => (
            <div className="timeline-item" key={index}>
              <div className="timeline-dot"></div>
              <span className="timeline-date">{exp.date}</span>
              <h3 className="timeline-title">{exp.title}</h3>
              <div className="timeline-company">
                <Briefcase size={16} /> {exp.company}
              </div>
              <div className="glass-card" style={{ padding: '1.5rem', marginTop: '1rem' }}>
                <ul className="timeline-desc">
                  {exp.description.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
