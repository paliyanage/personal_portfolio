import React from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { Mail, MapPin, Phone, Send } from 'lucide-react';

const Contact = () => {
  const { ref, inView } = useScrollAnimation();

  const [isSubmitting, setIsSubmitting] = React.useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    const formData = new FormData(e.target);
    
    fetch("https://formsubmit.co/ajax/liyanagepasindu326@gmail.com", {
        method: "POST",
        headers: { 
            'Accept': 'application/json'
        },
        body: formData
    })
    .then(response => response.json())
    .then(data => {
        alert('Thank you for reaching out! Your message has been sent successfully.');
        e.target.reset();
        setIsSubmitting(false);
    })
    .catch(error => {
        alert('There was an error sending your message. Please try again.');
        console.log(error);
        setIsSubmitting(false);
    });
  };

  return (
    <section id="contact" className="section" ref={ref} style={{ backgroundColor: 'var(--bg-secondary)' }}>
      <div className="container contact-container">
        <h2 className="section-title">Get In <span className="gradient-text">Touch</span></h2>
        
        <div className={`contact-cards animate-on-scroll ${inView ? 'is-visible' : ''}`}>
          <div className="glass-card contact-card">
            <div className="contact-icon">
              <Phone size={24} />
            </div>
            <div className="contact-info">
              <h3>Phone</h3>
              <p>+94 76 774 8052</p>
            </div>
          </div>
          
          <div className="glass-card contact-card">
            <div className="contact-icon">
              <Mail size={24} />
            </div>
            <div className="contact-info">
              <h3>Email</h3>
              <p>liyanagepasindu326@gmail.com</p>
            </div>
          </div>
          
          <div className="glass-card contact-card">
            <div className="contact-icon">
              <MapPin size={24} />
            </div>
            <div className="contact-info">
              <h3>Location</h3>
              <p>Matale, Sri Lanka</p>
            </div>
          </div>
        </div>

        <div className={`glass-card animate-on-scroll delay-200 ${inView ? 'is-visible' : ''}`}>
          <form className="contact-form" onSubmit={handleSubmit}>
            <input type="hidden" name="_captcha" value="false" />
            <input type="hidden" name="_template" value="table" />
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="name" className="form-label">Name</label>
                <input type="text" id="name" name="name" className="form-control" placeholder="John Doe" required />
              </div>
              <div className="form-group">
                <label htmlFor="email" className="form-label">Email</label>
                <input type="email" id="email" name="email" className="form-control" placeholder="john@example.com" required />
              </div>
            </div>
            <div className="form-group">
              <label htmlFor="subject" className="form-label">Subject</label>
              <input type="text" id="subject" name="_subject" className="form-control" placeholder="How can I help you?" required />
            </div>
            <div className="form-group">
              <label htmlFor="message" className="form-label">Message</label>
              <textarea id="message" name="message" className="form-control" placeholder="Your message here..." required></textarea>
            </div>
            <button type="submit" className="btn btn-primary" style={{ alignSelf: 'flex-start', marginTop: '1rem' }} disabled={isSubmitting}>
              {isSubmitting ? 'Sending...' : 'Send Message'} <Send size={18} />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
