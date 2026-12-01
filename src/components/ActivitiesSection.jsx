import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';

const EDITORIAL_EASE = [0.22, 1, 0.36, 1];

export default function ActivitiesSection({ activities }) {
  return (
    <section id="activities" className="editorial-section editorial-band-white section-anchor">
      <div className="site-container">
        <div className="editorial-grid">
          <div className="section-rail">
            <div className="section-num">03 / ENGAGEMENTS</div>
            <h2 className="section-heading">Activities &amp; Engagements</h2>
            <p className="section-note">
              Selected international conferences, global field schools, and collaborative research
              networks in environmental governance and coastal sustainability.
            </p>
          </div>

          <motion.ol
            className="activities-list"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
          >
            {activities.map((activity) => (
              <li key={activity.id} className="activity-row">
                <div className="activity-media">
                  {activity.image && (
                    <a
                      href={activity.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="activity-photo-link"
                      aria-label={`View official page for ${activity.title}`}
                      style={activity.imageBg ? { backgroundColor: activity.imageBg } : undefined}
                    >
                      <img
                        src={activity.image}
                        alt={activity.imageAlt || activity.title}
                        loading="lazy"
                        className="activity-photo"
                        style={{ objectPosition: activity.imagePosition || 'center center' }}
                      />
                    </a>
                  )}

                  <div className="activity-meta">
                    <span className="activity-date">{activity.date}</span>
                    <span className="activity-location">{activity.location}</span>
                  </div>
                </div>

                <div>
                  <div className="activity-category">{activity.category}</div>
                  <h3 className="activity-title">{activity.title}</h3>
                  <p className="activity-role">{activity.role}</p>

                  {activity.presentationTitle && (
                    <div className="activity-presentation">
                      <span>Presented Research / Output</span>
                      {activity.presentationTitle}
                    </div>
                  )}

                  <p className="activity-summary">{activity.summary}</p>

                  <a
                    href={activity.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-link"
                    style={{ fontSize: '0.88rem' }}
                  >
                    <span>{activity.linkLabel}</span>
                    <ArrowUpRight size={14} strokeWidth={1.75} />
                  </a>
                </div>
              </li>
            ))}
          </motion.ol>
        </div>
      </div>
    </section>
  );
}
