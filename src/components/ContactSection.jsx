import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, FileText, Mail, X } from 'lucide-react';
import {
  GoogleScholarIcon,
  InstagramIcon,
  LinkedInIcon,
  OrcidIcon,
} from './icons/AcademicIcons';

const EDITORIAL_EASE = [0.22, 1, 0.36, 1];

export default function ContactSection({ profile, galleryPhotos = [], onOpenCv }) {
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  useEffect(() => {
    if (!selectedPhoto) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedPhoto(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedPhoto]);

  const channels = [
    {
      name: 'Google Scholar',
      url: profile.googleScholarUrl,
      icon: <GoogleScholarIcon size={18} />,
    },
    {
      name: 'ORCID',
      url: profile.orcidUrl,
      icon: <OrcidIcon size={18} />,
    },
    {
      name: 'LinkedIn',
      url: profile.linkedinUrl,
      icon: <LinkedInIcon size={18} />,
    },
    {
      name: 'Instagram',
      url: profile.instagramUrl,
      icon: <InstagramIcon size={18} />,
    },
  ];

  return (
    <section id="contact" className="editorial-section section-anchor">
      <div className="site-container">
        <div className="editorial-grid">
          <div className="section-rail">
            <h2 className="section-heading">Contact &amp; Affiliation</h2>

            {galleryPhotos.length > 0 && (
              <div className="contact-marquee" aria-label="Research and fieldwork photo gallery">
                <div className="contact-marquee-track">
                  {[0, 1].map((copyIdx) => (
                    <div
                      key={copyIdx}
                      className="contact-marquee-group"
                      aria-hidden={copyIdx === 1 ? 'true' : undefined}
                    >
                      {galleryPhotos.map((photo) => (
                        <button
                          key={`${copyIdx}-${photo.id}`}
                          type="button"
                          className="contact-marquee-card"
                          tabIndex={copyIdx === 1 ? -1 : 0}
                          aria-label={photo.alt}
                          onClick={() => setSelectedPhoto(photo)}
                        >
                          <img
                            src={photo.src}
                            alt={photo.alt}
                            loading="lazy"
                            className="contact-marquee-img"
                            style={{ objectPosition: photo.position || '50% 40%' }}
                          />
                        </button>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <motion.div
            className="contact-grid"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
          >
            <div>
              <div className="contact-info-card">
                <div className="affiliation-block">
                  <div className="subblock-title">Institutional Affiliation</div>
                  <address className="affiliation-lines" style={{ fontStyle: 'normal' }}>
                    <span>Faculty of Economics and Business</span>
                    <span>Universitas Diponegoro</span>
                    <span className="affiliation-city">{profile.city}</span>
                  </address>
                </div>

                <div className="email-block" style={{ marginBottom: 0 }}>
                  <div className="subblock-title">Open for Collaboration</div>
                  <a href={`mailto:${profile.email}`} className="email-address">
                    {profile.email}
                  </a>
                  <div className="email-actions">
                    <a href={`mailto:${profile.email}`} className="btn-ink btn-sm">
                      <Mail size={14} strokeWidth={1.75} />
                      <span>Send Email</span>
                    </a>
                  </div>
                </div>
              </div>

              <div className="cv-callout">
                <h3 className="cv-callout-title">Curriculum Vitae</h3>
                <p className="cv-callout-desc">
                  View a structured, print-ready academic Curriculum Vitae containing education,
                  appointments, Google Scholar publications, and international engagements.
                </p>
                <button type="button" className="btn-outline btn-sm" onClick={onOpenCv}>
                  <FileText size={14} strokeWidth={1.75} />
                  <span>Open Curriculum Vitae</span>
                </button>
              </div>
            </div>

            <div>
              <div className="subblock-title">Academic Profiles &amp; Channels</div>
              <ul className="directory-list">
                {channels.map((channel) => (
                  <li key={channel.name}>
                    <a
                      href={channel.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="directory-link"
                    >
                      <div className="directory-left">
                        <span className="directory-icon">{channel.icon}</span>
                        <span className="directory-name">{channel.name}</span>
                      </div>
                      <ArrowUpRight size={16} strokeWidth={1.75} className="directory-arrow" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>

      {selectedPhoto && (
        <div
          className="gallery-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Enlarged gallery photograph"
          onClick={() => setSelectedPhoto(null)}
        >
          <button
            type="button"
            className="gallery-lightbox-close"
            aria-label="Close photograph"
            onClick={() => setSelectedPhoto(null)}
          >
            <X size={20} />
          </button>
          <img
            src={selectedPhoto.src}
            alt={selectedPhoto.alt}
            className="gallery-lightbox-img"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </section>
  );
}
