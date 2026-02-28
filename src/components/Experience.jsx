import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBriefcase, faCalendarDays, faLocationDot } from '@fortawesome/free-solid-svg-icons';
import { experiences } from '../data/portfolioData';
import './Experience.css';

function ExperienceCard({ exp, index }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="exp-card card"
    >
      <div className="exp-card-header">
        <div className="exp-icon-wrap" style={{ background: `${exp.color}18`, color: exp.color }}>
          <FontAwesomeIcon icon={faBriefcase} />
        </div>
        <div className="exp-meta">
          <span className={`exp-type-badge`} style={{ background: `${exp.color}15`, color: exp.color }}>
            {exp.type}
          </span>
          <h3 className="exp-role">{exp.role}</h3>
          <div className="exp-company">{exp.company}</div>
          <div className="exp-details">
            <span><FontAwesomeIcon icon={faCalendarDays} /> {exp.period}</span>
            <span><FontAwesomeIcon icon={faLocationDot} /> {exp.location}</span>
          </div>
        </div>
      </div>
      <div className="exp-divider" />
      <ul className="exp-achievements">
        {exp.achievements.map((a, i) => (
          <li key={i}>
            <span className="ach-dot" style={{ background: exp.color }} />
            {a}
          </li>
        ))}
      </ul>
      <div className="exp-skills">
        {exp.skills.map(s => (
          <span className="exp-skill-tag" key={s} style={{ borderColor: `${exp.color}40`, color: exp.color }}>
            {s}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

export default function Experience() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  return (
    <section className="experience" id="experience">
      <div className="container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="section-header"
        >
          <span className="section-tag">Work History</span>
          <h2 className="section-title">My <span>Experience</span></h2>
          <p className="section-subtitle">
            A journey of learning, testing, and growing one bug at a time.
          </p>
        </motion.div>

        <div className="exp-timeline">
          <div className="timeline-line" />
          {experiences.map((exp, i) => (
            <div className="timeline-item" key={exp.id}>
              <div className="timeline-dot" style={{ background: exp.color }} />
              <ExperienceCard exp={exp} index={i} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
