import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Mail } from 'lucide-react';
import portraitImg from '../assets/jubakti-profile.jpg';

const EDITORIAL_EASE = [0.22, 1, 0.36, 1];

export default function ProfileSection({ profile }) {
  return (
    <>
      {/* Academic Masthead & Hero */}
      <section id="top" className="hero-section">
        <div className="site-container">
          <motion.div
            className="hero-grid"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
          >
            <div className="hero-copy">
              <div className="hero-heading-group">
                <h1 className="hero-title">{profile.fullName}</h1>

                <p className="hero-subtitle">
                  Master&apos;s Student in Economics at the Faculty of Economics and Business,
                  Universitas Diponegoro, researching environmental and resource economics,
                  gender studies, and the blue economy.
                </p>
              </div>

              <div className="hero-details-group">
                <div className="appointments-block">
                  <div className="appointments-label">Current Academic Appointments &amp; Affiliations</div>
                  <ol className="appointments-list">
                    {profile.appointments.map((item, idx) => (
                      <li key={item.role} className="appointment-row">
                        <span className="appointment-index">0{idx + 1}</span>
                        <div>
                          <div className="appointment-role">{item.role}</div>
                          <div className="appointment-org">{item.organization}</div>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="hero-actions">
                  <a
                    href={profile.googleScholarUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-hero-primary"
                  >
                    <span>Google Scholar</span>
                    <ArrowUpRight size={14} strokeWidth={1.75} />
                  </a>

                  <a
                    href={profile.orcidUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-hero-outline"
                  >
                    <span>ORCID</span>
                    <ArrowUpRight size={14} strokeWidth={1.75} />
                  </a>

                  <a href={`mailto:${profile.email}`} className="btn-hero-outline">
                    <Mail size={14} strokeWidth={1.75} />
                    <span>Email</span>
                  </a>
                </div>
              </div>
            </div>

            <figure className="portrait-column">
              <div className="portrait-frame">
                <div className="portrait-image-wrap">
                  <img
                    src={portraitImg}
                    alt="Jubakti Anggoro, S.E. standing before the Universitas Diponegoro institutional flags"
                    className="portrait-img"
                  />
                </div>
              </div>

              <figcaption className="portrait-caption">
                <span className="portrait-caption-title">{profile.department}</span>
                <span className="portrait-caption-sub">
                  {profile.university} · {profile.city}
                </span>
                <div className="portrait-ids">
                  <a
                    href={profile.orcidUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    ORCID {profile.orcidId}
                  </a>
                  <a href={`mailto:${profile.email}`}>{profile.email}</a>
                </div>
              </figcaption>
            </figure>
          </motion.div>
        </div>
      </section>

      {/* Section 01: Profile, About Me, Research Interests, Education */}
      <section id="profile" className="editorial-section editorial-band-white section-anchor">
        <div className="site-container">
          <div className="editorial-grid">
            <div className="section-rail">
              <div className="section-num">01 / PROFILE</div>
              <h2 className="section-heading">Biography &amp; Academic Background</h2>
              <p className="section-note">
                Interdisciplinary economic inquiry examining coastal livelihoods, natural resource
                governance, gender equity, and sustainable development.
              </p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
            >
              <div className="subblock-title">About Me</div>
              <div className="bio-prose">
                {profile.aboutParagraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              <div className="profile-subgrid">
                <div>
                  <h3 className="subblock-title">Research Interests</h3>
                  <ol className="interests-list">
                    {profile.researchInterests.map((interest, idx) => (
                      <li key={interest} className="interest-item">
                        <span className="interest-num">0{idx + 1}</span>
                        <span className="interest-name">{interest}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                <div>
                  <h3 className="subblock-title">Education</h3>
                  <ul className="education-list">
                    {profile.education.map((edu) => (
                      <li key={edu.degree} className="education-item">
                        <span className="education-status">{edu.status}</span>
                        <span className="education-degree">{edu.degree}</span>
                        <div className="education-inst">{edu.institution}</div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
