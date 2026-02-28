import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCode, faEnvelope, faHeart, faArrowUp } from '@fortawesome/free-solid-svg-icons';
import { faGithub, faLinkedin } from '@fortawesome/free-brands-svg-icons';
import { navLinks, personalInfo } from '../data/portfolioData';
import './Footer.css';

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="footer">
      <div className="footer-wave">
        <svg viewBox="0 0 1440 80" preserveAspectRatio="none">
          <path d="M0,40 C360,80 1080,0 1440,40 L1440,80 L0,80 Z" fill="var(--footer-bg)" />
        </svg>
      </div>
      <div className="footer-body">
        <div className="container">
          <div className="footer-top">
            <div className="footer-brand">
              <div className="footer-logo">
                <span className="logo-icon-f"><FontAwesomeIcon icon={faCode} /></span>
                <span className="footer-logo-text">{personalInfo.name}<span>.in</span></span>
              </div>
              <p className="footer-tagline">
                {personalInfo.role} passionate about delivering <br />
                flawless software experiences.
              </p>
              <div className="footer-socials">
                <a href={personalInfo.github} target="_blank" rel="noreferrer" className="footer-social-btn" title="GitHub">
                  <FontAwesomeIcon icon={faGithub} />
                </a>
                <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" className="footer-social-btn" title="LinkedIn">
                  <FontAwesomeIcon icon={faLinkedin} />
                </a>
                <a href={`mailto:${personalInfo.email}`} className="footer-social-btn" title="Email">
                  <FontAwesomeIcon icon={faEnvelope} />
                </a>
              </div>
            </div>

            <div className="footer-nav">
              <h4 className="footer-nav-title">Quick Links</h4>
              <ul className="footer-links">
                {navLinks.map(s => (
                  <li key={s.label}>
                    <a href={s.href}
                      onClick={(e) => { e.preventDefault(); document.querySelector(s.href).scrollIntoView({ behavior: 'smooth' }); }}>
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="footer-contact-info">
              <h4 className="footer-nav-title">Contact Info</h4>
              <div className="footer-contact-list">
                <div className="fci-item">
                  <FontAwesomeIcon icon={faEnvelope} />
                  <span>{personalInfo.email}</span>
                </div>
                <div className="fci-item">
                  <FontAwesomeIcon icon={faGithub} />
                  <span>{personalInfo.githubDisplay}</span>
                </div>
                <div className="fci-item">
                  <FontAwesomeIcon icon={faLinkedin} />
                  <span>{personalInfo.linkedinDisplay}</span>
                </div>
              </div>
              <div className="footer-availability">
                <span className="avail-dot" />
                Available for Opportunities
              </div>
            </div>
          </div>

          <div className="footer-divider" />
          <div className="footer-bottom">
            <p className="footer-copy">
              © {new Date().getFullYear()} Yogeesh. Made with <FontAwesomeIcon icon={faHeart} className="heart-icon" /> in India.
            </p>
            <button className="scroll-top-btn" onClick={scrollTop} title="Back to top">
              <FontAwesomeIcon icon={faArrowUp} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
