import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowDown, faEnvelope, faBug, faCircleCheck, faBolt } from '@fortawesome/free-solid-svg-icons';
import { faGithub, faLinkedin } from '@fortawesome/free-brands-svg-icons';
import { personalInfo, heroStats, heroFloatingCards } from '../data/portfolioData';
import './Hero.css';

const fcIconMap = {
  faBug, faCircleCheck, faBolt,
};

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
});

export default function Hero() {
  return (
    <section className="hero" id="hero">
      {/* Background blobs */}
      <div className="hero-blob hero-blob-1" />
      <div className="hero-blob hero-blob-2" />
      <div className="hero-blob hero-blob-3" />

      <div className="container hero-container">
        <div className="hero-content">
          <motion.div {...fadeUp(0.1)} className="hero-badge">
            <span className="badge-dot" />
            {personalInfo.heroBadgeText}
          </motion.div>

          <motion.h1 {...fadeUp(0.2)} className="hero-title">
            Hi, I'm <span className="gradient-text">{personalInfo.name}</span>
            <br />
            <span className="hero-role">
              <FontAwesomeIcon icon={faBug} className="role-icon" />
              {personalInfo.role}
            </span>
          </motion.h1>

          <motion.p {...fadeUp(0.35)} className="hero-desc">
            {personalInfo.heroDesc}
          </motion.p>

          <motion.div {...fadeUp(0.45)} className="hero-stats">
            {heroStats.map(stat => (
              <div className="hero-stat" key={stat.label}>
                <span className="stat-value">{stat.value}</span>
                <span className="stat-label">{stat.label}</span>
              </div>
            ))}
          </motion.div>

          <motion.div {...fadeUp(0.55)} className="hero-actions">
            <a href="#contact" className="btn btn-primary"
              onClick={(e) => { e.preventDefault(); document.querySelector('#contact').scrollIntoView({ behavior: 'smooth' }); }}>
              <FontAwesomeIcon icon={faEnvelope} /> Get In Touch
            </a>
            <a href="#projects" className="btn btn-outline"
              onClick={(e) => { e.preventDefault(); document.querySelector('#projects').scrollIntoView({ behavior: 'smooth' }); }}>
              View My Work <FontAwesomeIcon icon={faArrowDown} />
            </a>
          </motion.div>

          <motion.div {...fadeUp(0.65)} className="hero-socials">
            <a href={personalInfo.github} target="_blank" rel="noreferrer" className="social-btn" title="GitHub">
              <FontAwesomeIcon icon={faGithub} />
            </a>
            <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" className="social-btn" title="LinkedIn">
              <FontAwesomeIcon icon={faLinkedin} />
            </a>
            <a href={`mailto:${personalInfo.email}`} className="social-btn" title="Email">
              <FontAwesomeIcon icon={faEnvelope} />
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="hero-visual"
        >
          <div className="avatar-wrapper">
            <div className="avatar-ring" />
            <div className="avatar">
              <span className="avatar-initials">{personalInfo.initials}</span>
            </div>
            <div className="avatar-badge">
              <FontAwesomeIcon icon={faCircleCheck} style={{ color: 'var(--secondary)' }} />
              <span>{personalInfo.avatarBadge}</span>
            </div>
          </div>

          {heroFloatingCards.map(card => (
            <div className={`floating-card ${card.cssClass}`} key={card.cssClass}>
              <span className="fc-icon"><FontAwesomeIcon icon={fcIconMap[card.icon]} /></span>
              <div>
                <div className="fc-title">{card.title}</div>
                <div className="fc-sub">{card.sub}</div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      <motion.a
        href="#about"
        className="scroll-hint"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 1.8 }}
        onClick={(e) => { e.preventDefault(); document.querySelector('#about').scrollIntoView({ behavior: 'smooth' }); }}
      >
        <FontAwesomeIcon icon={faArrowDown} /> Scroll to explore
      </motion.a>
    </section>
  );
}
