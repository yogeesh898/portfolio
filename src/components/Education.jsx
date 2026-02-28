import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBookOpen, faCalendarDays, faTrophy, faGraduationCap } from '@fortawesome/free-solid-svg-icons';
import { education } from '../data/portfolioData';
import './Education.css';

const eduIconMap = { faGraduationCap, faBookOpen };

export default function Education() {
  return (
    <section className="education" id="education">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="section-header"
        >
          <span className="section-tag">Academic Background</span>
          <h2 className="section-title">My <span>Education</span></h2>
          <p className="section-subtitle">
            The academic foundation that fuels my passion for quality and technology.
          </p>
        </motion.div>

        <div className="edu-grid">
          {education.map((edu, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="edu-card card"
            >
              <div className="edu-card-top" style={{ background: `${edu.color}10` }}>
                <div className="edu-icon-big"><FontAwesomeIcon icon={eduIconMap[edu.icon]} /></div>
                <div className="edu-badge" style={{ background: edu.color }}>
                  <FontAwesomeIcon icon={faTrophy} /> {edu.grade}
                </div>
              </div>
              <div className="edu-card-body">
                <h3 className="edu-degree">{edu.degree}</h3>
                <p className="edu-field">{edu.field}</p>
                <p className="edu-institution"><FontAwesomeIcon icon={faBookOpen} /> {edu.institution}</p>
                <p className="edu-period"><FontAwesomeIcon icon={faCalendarDays} /> {edu.period}</p>
                <ul className="edu-highlights">
                  {edu.highlights.map((h, hi) => (
                    <li key={hi}>
                      <span className="edu-dot" style={{ background: edu.color }} />
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
