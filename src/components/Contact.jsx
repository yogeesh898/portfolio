import { useState } from 'react';
import emailjs from '@emailjs/browser';
import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEnvelope, faPhone, faLocationDot, faPaperPlane, faUser, faCommentDots } from '@fortawesome/free-solid-svg-icons';
import { faLinkedin, faGithub } from '@fortawesome/free-brands-svg-icons';
import { personalInfo, contactInfoList } from '../data/portfolioData';
import './Contact.css';

const EMAILJS_SERVICE_ID  = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const EMAILJS_PUBLIC_KEY  = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

// Icon lookup — keys match contactInfoList.iconKey
const contactIconMap = {
  mail: <FontAwesomeIcon icon={faEnvelope} />,
  phone: <FontAwesomeIcon icon={faPhone} />,
  location: <FontAwesomeIcon icon={faLocationDot} />,
  linkedin: <FontAwesomeIcon icon={faLinkedin} />,
  github: <FontAwesomeIcon icon={faGithub} />,
};

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const templateParams = {
      name:    form.name,
      email:   form.email,
      subject: form.subject,
      message: form.message,
      time:    new Date().toLocaleString('en-IN', {
        dateStyle: 'medium',
        timeStyle: 'short',
      }),
    };

    emailjs
      .send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        templateParams,
        EMAILJS_PUBLIC_KEY
      )
      .then(() => {
        setLoading(false);
        setSubmitted(true);
        setForm({ name: '', email: '', subject: '', message: '' });
      })
      .catch((err) => {
        setLoading(false);
        setError('Failed to send message. Please try again or email me directly.');
        console.error('EmailJS error:', err);
      });
  };

  return (
    <section className="contact" id="contact">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="section-header"
        >
          <span className="section-tag">Get In Touch</span>
          <h2 className="section-title">Contact <span>Me</span></h2>
          <p className="section-subtitle">
            Have a project in mind or want to discuss opportunities? I'd love to hear from you!
          </p>
        </motion.div>

        <div className="contact-grid">
          {/* Info side */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="contact-info-side"
          >
            <div className="contact-intro">
              <h3 className="contact-intro-title">Let's Build Something Great Together</h3>
              <p className="contact-intro-text">
                Whether you need a dedicated QA engineer, want to collaborate on a project,
                or just want to say hi — my inbox is always open.
              </p>
            </div>
            <div className="contact-info-list">
              {contactInfoList.map((info) => (
                <a key={info.label} href={info.href} className="contact-info-item" target={info.href.startsWith('http') ? '_blank' : '_self'}>
                  <div className="ci-icon" style={{ background: `${info.color}15`, color: info.color }}>
                    {contactIconMap[info.iconKey]}
                  </div>
                  <div>
                    <div className="ci-label">{info.label}</div>
                    <div className="ci-value">{info.value}</div>
                  </div>
                </a>
              ))}
            </div>
            <div className="contact-socials">
              <a href={personalInfo.github} target="_blank" rel="noreferrer" className="cs-btn">
                <FontAwesomeIcon icon={faGithub} /> GitHub
              </a>
              <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" className="cs-btn">
                <FontAwesomeIcon icon={faLinkedin} /> LinkedIn
              </a>
            </div>
          </motion.div>

          {/* Form side */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="contact-form-side"
          >
            {submitted ? (
              <div className="contact-success">
                <div className="success-icon"><FontAwesomeIcon icon={faEnvelope} style={{ color: 'var(--secondary)', fontSize: '2.5rem' }} /></div>
                <h3>Message Sent!</h3>
                <p>Thank you for reaching out. I'll get back to you within 24 hours.</p>
                <button className="btn btn-primary" onClick={() => setSubmitted(false)}>Send Another</button>
              </div>
            ) : (
              <form className="contact-form card" onSubmit={handleSubmit}>
                <h3 className="form-title">Send a Message</h3>
                <div className="form-row">
                  <div className="form-group">
                    <label><FontAwesomeIcon icon={faUser} /> Full Name</label>
                    <input type="text" name="name" value={form.name} onChange={handleChange}
                      placeholder="John Doe" required />
                  </div>
                  <div className="form-group">
                    <label><FontAwesomeIcon icon={faEnvelope} /> Email Address</label>
                    <input type="email" name="email" value={form.email} onChange={handleChange}
                      placeholder="john@example.com" required />
                  </div>
                </div>
                <div className="form-group">
                  <label><FontAwesomeIcon icon={faCommentDots} /> Subject</label>
                  <input type="text" name="subject" value={form.subject} onChange={handleChange}
                    placeholder="Job Opportunity / Collaboration" required />
                </div>
                <div className="form-group">
                  <label><FontAwesomeIcon icon={faCommentDots} /> Message</label>
                  <textarea name="message" value={form.message} onChange={handleChange}
                    placeholder="Tell me about the project or opportunity..." rows={5} required />
                </div>
                <button type="submit" className={`btn btn-primary submit-btn ${loading ? 'loading' : ''}`} disabled={loading}>
                  {loading ? <span className="spinner" /> : <FontAwesomeIcon icon={faPaperPlane} />}
                  {loading ? 'Sending...' : 'Send Message'}
                </button>
                {error && <p className="form-error">{error}</p>}
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
