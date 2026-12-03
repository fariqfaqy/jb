import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { GoogleScholarIcon, OrcidIcon } from './icons/AcademicIcons';

const EDITORIAL_EASE = [0.22, 1, 0.36, 1];

export default function PublicationsSection({
  publications,
  scholarMetrics,
  orcidUrl,
  ongoingProjects = [],
}) {
  return (
    <section id="publications" className="editorial-section section-anchor">
      <div className="site-container">
        <div className="editorial-grid">
          <div className="section-rail">
            <h2 className="section-heading">Research &amp; Publications</h2>

            <div className="scholar-rail-links">
              <a
                href={scholarMetrics.profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rail-profile-link"
              >
                <GoogleScholarIcon size={15} />
                <span>Google Scholar Profile</span>
                <ArrowUpRight size={14} strokeWidth={1.75} />
              </a>

              {orcidUrl && (
                <a
                  href={orcidUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rail-profile-link"
                >
                  <OrcidIcon size={15} />
                  <span>ORCID Profile</span>
                  <ArrowUpRight size={14} strokeWidth={1.75} />
                </a>
              )}
            </div>

            {ongoingProjects.length > 0 && (
              <div className="ongoing-projects-block">
                <h3 className="subblock-title">Ongoing Projects</h3>
                <ul className="ongoing-projects-list">
                  {ongoingProjects.map((project) => (
                    <li key={project.id} className="ongoing-project-item">
                      <span className="ongoing-project-period">{project.period} | </span>
                      <strong>{project.collaborator}:</strong> {project.topic}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <motion.ul
            className="pub-list"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
          >
            {publications.map((pub) => {
              const primaryLink = pub.publisherUrl || pub.scholarUrl;
              return (
                <li key={pub.id}>
                  <a
                    href={primaryLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pub-title-link"
                  >
                    <span className="pub-title-text">{pub.title}</span>
                    <ArrowUpRight size={16} strokeWidth={1.75} className="pub-title-arrow" />
                  </a>
                </li>
              );
            })}
          </motion.ul>
        </div>
      </div>
    </section>
  );
}
