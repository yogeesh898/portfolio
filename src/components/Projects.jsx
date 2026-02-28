import { useState } from 'react';
import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowUpRightFromSquare, faTag, faCartShopping, faRobot, faPlug, faMobileScreen, faChartBar, faBolt } from '@fortawesome/free-solid-svg-icons';
import { faGithub } from '@fortawesome/free-brands-svg-icons';
import { projects } from '../data/portfolioData';
import './Projects.css';

const projIconMap = { faCartShopping, faRobot, faPlug, faMobileScreen, faChartBar, faBolt };

const categories = ['All', ...new Set(projects.map(p => p.category))];

export default function Projects() {
  const [active, setActive] = useState('All');
  const filtered = active === 'All' ? projects : projects.filter(p => p.category === active);

  return (
    <section className="projects" id="projects">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="section-header"
        >
          <span className="section-tag">My Portfolio</span>
          <h2 className="section-title"><span>Projects</span> I've Built</h2>
          <p className="section-subtitle">
            Real-world testing projects demonstrating quality assurance expertise.
          </p>
        </motion.div>

        <div className="project-filters">
          {categories.map(cat => (
            <button
              key={cat}
              className={`filter-btn ${active === cat ? 'active' : ''}`}
              onClick={() => setActive(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {filtered.map((proj, i) => (
            <motion.div
              key={proj.id}
              layout
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="project-card card"
            >
              <div className="project-top" style={{ background: `${proj.color}12` }}>
                <span className="project-icon"><FontAwesomeIcon icon={projIconMap[proj.icon]} /></span>
                <span className={`project-status ${proj.status === 'In Progress' ? 'status-progress' : 'status-done'}`}>
                  {proj.status}
                </span>
              </div>
              <div className="project-body">
                <h3 className="project-title">{proj.title}</h3>
                <p className="project-desc">{proj.description}</p>
                <div className="project-tags">
                  {proj.tags.map(tag => (
                    <span key={tag} className="project-tag" style={{ color: proj.color, borderColor: `${proj.color}40` }}>
                      <FontAwesomeIcon icon={faTag} /> {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div className="project-footer">
                <a href={proj.github} className="proj-link" target="_blank" rel="noreferrer">
                  <FontAwesomeIcon icon={faGithub} /> Code
                </a>
                <a href={proj.demo} className="proj-link proj-link-primary" target="_blank" rel="noreferrer"
                  style={{ color: proj.color, borderColor: `${proj.color}40` }}>
                  <FontAwesomeIcon icon={faArrowUpRightFromSquare} /> View
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
