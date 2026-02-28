import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUser, faLocationDot, faBriefcase, faBookOpen } from '@fortawesome/free-solid-svg-icons';
import { personalInfo, aboutQuickInfo } from '../data/portfolioData';
import './About.css';

// Icon lookup — keys match aboutQuickInfo.iconKey
const iconMap = {
  user: <FontAwesomeIcon icon={faUser} />,
  brief: <FontAwesomeIcon icon={faBriefcase} />,
  location: <FontAwesomeIcon icon={faLocationDot} />,
  book: <FontAwesomeIcon icon={faBookOpen} />,
};

function AnimatedSection({ children, delay = 0 }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export default function About() {
  return (
    <section className="about" id="about">
      <div className="container">
        <AnimatedSection>
          <div className="section-header">
            <span className="section-tag">About Me</span>
            <h2 className="section-title">Who Am <span>I?</span></h2>
            <p className="section-subtitle">
              A dedicated Quality Assurance professional passionate about building
              reliable, bug-free software systems.
            </p>
          </div>
        </AnimatedSection>

        <div className="about-grid">
          <AnimatedSection delay={0.1}>
            <div className="about-image-side">
              <div className="about-image-container">
                <div className="about-avatar">
                  <span>{personalInfo.initials}</span>
                </div>
                <div className="about-image-deco deco-1" />
                <div className="about-image-deco deco-2" />
              </div>
              <div className="about-quick-info">
                {aboutQuickInfo.map(d => (
                  <div className="quick-info-item" key={d.label}>
                    <span className="qi-icon">{iconMap[d.iconKey]}</span>
                    <div>
                      <div className="qi-label">{d.label}</div>
                      <div className="qi-value">{d.value}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <div className="about-text-side">
              <h3 className="about-heading">
                {personalInfo.tagline.split(' ').slice(0, -1).join(' ')}{' '}
                <span className="gradient-text">
                  {personalInfo.tagline.split(' ').slice(-1)[0]}
                </span>
              </h3>
              {personalInfo.bio.map((para, i) => (
                <p key={i} className="about-para" dangerouslySetInnerHTML={{ __html: para }} />
              ))}
              <div className="about-tags">
                {personalInfo.traits.map(tag => (
                  <span className="about-tag" key={tag}>{tag}</span>
                ))}
              </div>
              <a href="#contact" className="btn btn-primary"
                onClick={(e) => { e.preventDefault(); document.querySelector('#contact').scrollIntoView({ behavior: 'smooth' }); }}>
                Let's Connect
              </a>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
