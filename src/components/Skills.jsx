import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFlask, faScrewdriverWrench, faLaptopCode, faClipboardList } from '@fortawesome/free-solid-svg-icons';
import { skillCategories, toolsList } from '../data/portfolioData';
import './Skills.css';

function SkillBar({ name, level, color, delay }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });
  return (
    <div className="skill-bar-item" ref={ref}>
      <div className="skill-bar-header">
        <span className="skill-name">{name}</span>
        <span className="skill-pct" style={{ color }}>{level}%</span>
      </div>
      <div className="skill-bar-track">
        <motion.div
          className="skill-bar-fill"
          style={{ background: `linear-gradient(90deg, ${color}, ${color}99)` }}
          initial={{ width: 0 }}
          animate={isInView ? { width: `${level}%` } : {}}
          transition={{ duration: 1, delay, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
    </div>
  );
}

const skillIconMap = { faFlask, faScrewdriverWrench, faLaptopCode, faClipboardList };

export default function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  return (
    <section className="skills" id="skills">
      <div className="container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="section-header"
        >
          <span className="section-tag">Technical Skills</span>
          <h2 className="section-title">My <span>Skill Set</span></h2>
          <p className="section-subtitle">
            A comprehensive toolkit built through hands-on experience and continuous learning.
          </p>
        </motion.div>
        <div className="skills-grid">
          {skillCategories.map((cat, ci) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: ci * 0.1 }}
              className="skill-category card"
            >
              <div className="skill-cat-header">
                <span className="skill-cat-icon"><FontAwesomeIcon icon={skillIconMap[cat.icon]} /></span>
                <h3 className="skill-cat-title" style={{ color: cat.color }}>{cat.title}</h3>
              </div>
              <div className="skill-bars">
                {cat.skills.map((s, si) => (
                  <SkillBar key={s.name} {...s} color={cat.color} delay={si * 0.1} />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="tools-row"
        >
          <h3 className="tools-title">Tools I've Worked With</h3>
          <div className="tools-grid">
            {toolsList.map(tool => (
              <div className="tool-chip" key={tool}>{tool}</div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
