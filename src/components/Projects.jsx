import React from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { ExternalLink, Code, Code2, ShieldAlert } from 'lucide-react';

const Projects = () => {
  const { ref, inView } = useScrollAnimation();

  const projects = [
    {
      title: 'The Security Test Application',
      description: 'An automated security auditing tool designed to support IT auditors in performing efficient vulnerability assessments. The application conducts system and network scans, logs results in real time, and generates professional PDF audit reports.',
      tech: ['ReactJS', 'Python', 'FastAPI', 'Port Scanning', 'DNS Lookup', 'WPA/WPA2 Testing'],
      icon: <ShieldAlert size={60} />,
      links: {
        github: '#',
        live: '#'
      }
    },
    {
      title: 'Phishing Detection Extension',
      description: 'An innovative browser extension to combat phishing attacks by analyzing URLs in real-time and providing users with threat assessments and precautionary measures. Leveraged the Virus Total database for accurate threat detection.',
      tech: ['JavaScript', 'Browser API', 'Virus Total API', 'Real-time Analysis'],
      icon: <Code2 size={60} />,
      links: {
        github: 'https://github.com/LasanM/COMPREHENSIVE-WEBSITE-CREDIBILITY-ASSESSMENT-AND-REDIRECTION-PLUG-IN',
        live: '#'
      }
    }
  ];

  return (
    <section id="projects" className="section" ref={ref}>
      <div className="container">
        <h2 className="section-title">Featured <span className="gradient-text">Projects</span></h2>
        
        <div className={`projects-grid animate-on-scroll delay-100 ${inView ? 'is-visible' : ''}`}>
          {projects.map((project, index) => (
            <div className="glass-card project-card" key={index}>
              <div className="project-img-wrapper">
                <div className="project-img-icon">
                  {project.icon}
                </div>
              </div>
              <div className="project-content">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-desc">{project.description}</p>
                <div className="project-tech">
                  {project.tech.map((tech, i) => (
                    <span className="tech-tag" key={i}>{tech}</span>
                  ))}
                </div>
                <div className="project-links">
                  <a href={project.links.github} target="_blank" rel="noreferrer" className="project-link">
                    <Code size={18} /> Source Code
                  </a>
                  {/* <a href={project.links.live} className="project-link">
                    <ExternalLink size={18} /> Live Demo
                  </a> */}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
