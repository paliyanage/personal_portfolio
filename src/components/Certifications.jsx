import React from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { Award, Badge, Medal } from 'lucide-react';

const Certifications = () => {
  const { ref, inView } = useScrollAnimation();

  const certifications = [
    {
      title: 'Certified in Cybersecurity (CC)',
      issuer: 'ISC2',
      icon: <Award size={30} />
    },
    {
      title: 'Google Python',
      issuer: 'Google',
      icon: <Badge size={30} />
    },
    {
      title: 'Ethical Hacking',
      issuer: 'Udemy',
      icon: <Medal size={30} />
    }
  ];

  return (
    <section id="certifications" className="section" ref={ref}>
      <div className="container">
        <h2 className="section-title">Licenses & <span className="gradient-text">Certifications</span></h2>
        
        <div className={`certs-grid animate-on-scroll delay-200 ${inView ? 'is-visible' : ''}`}>
          {certifications.map((cert, index) => (
            <div className="glass-card cert-card" key={index}>
              <div className="cert-icon">
                {cert.icon}
              </div>
              <div className="cert-info">
                <h3>{cert.title}</h3>
                <p>{cert.issuer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
