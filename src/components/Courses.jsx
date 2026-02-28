import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTrophy, faArrowUpRightFromSquare, faCalendarDays, faBullseye, faRobot, faPlug, faPersonRunning, faDatabase, faBolt } from '@fortawesome/free-solid-svg-icons';
import { certificates } from '../data/portfolioData';
import './Courses.css';

const certIconMap = { faBullseye, faRobot, faPlug, faPersonRunning, faDatabase, faBolt };

export default function Courses() {
  return (
    <section className="courses" id="courses">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="section-header"
        >
          <span className="section-tag">Learning & Achievements</span>
          <h2 className="section-title">Courses & <span>Certificates</span></h2>
          <p className="section-subtitle">
            Continuously upskilling through industry-recognized certifications and courses.
          </p>
        </motion.div>

        <div className="courses-grid">
          {certificates.map((cert, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="cert-card card"
            >
              <div className="cert-header" style={{ background: `${cert.color}10`, borderBottom: `2px solid ${cert.color}30` }}>
                <span className="cert-icon"><FontAwesomeIcon icon={certIconMap[cert.icon]} /></span>
                <span className="cert-badge" style={{ background: cert.color }}>{cert.badge}</span>
              </div>
              <div className="cert-body">
                <h3 className="cert-title">{cert.title}</h3>
                <div className="cert-issuer">{cert.issuer}</div>
                <p className="cert-desc">{cert.desc}</p>
                <div className="cert-footer">
                  <span className="cert-date"><FontAwesomeIcon icon={faCalendarDays} /> {cert.date}</span>
                  <span className="cert-id">ID: {cert.id}</span>
                </div>
                <a href="#" className="cert-verify-btn" style={{ color: cert.color, borderColor: `${cert.color}40` }}>
                  <FontAwesomeIcon icon={faTrophy} /> View Certificate <FontAwesomeIcon icon={faArrowUpRightFromSquare} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
