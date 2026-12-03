import React, { useEffect, useRef } from 'react';
import { Printer, X } from 'lucide-react';

export default function CvModal({ isOpen, onClose, data }) {
  const closeBtnRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    closeBtnRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const { profile, publications, ongoingProjects = [], activities } = data;

  return (
    <div
      className="cv-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-document-title"
      onClick={onClose}
    >
      <div className="cv-sheet" onClick={(e) => e.stopPropagation()}>
        <div className="cv-toolbar no-print">
          <span className="cv-toolbar-label">
            Curriculum Vitae<span className="cv-toolbar-sub"> · Printable Document</span>
          </span>
          <div className="cv-toolbar-actions">
            <button
              type="button"
              className="btn-ink btn-sm"
              onClick={() => window.print()}
            >
              <Printer size={14} strokeWidth={1.75} />
              <span>Print / PDF</span>
            </button>
            <button
              ref={closeBtnRef}
              type="button"
              className="btn-outline btn-sm cv-close-btn"
              onClick={onClose}
              aria-label="Close Curriculum Vitae"
            >
              <X size={15} strokeWidth={1.75} />
              <span className="cv-close-text">Close</span>
            </button>
          </div>
        </div>

        <article className="cv-paper">
          <header className="cv-header">
            <h2 id="cv-document-title" className="cv-name">
              {profile.fullName}
            </h2>
            <p className="cv-tagline">
              {profile.headline} · {profile.city}
            </p>
            <div className="cv-contact-line">
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
              <a href={profile.orcidUrl} target="_blank" rel="noopener noreferrer">
                ORCID: {profile.orcidId}
              </a>
              <a href={profile.googleScholarUrl} target="_blank" rel="noopener noreferrer">
                Google Scholar
              </a>
              <a href={profile.linkedinUrl} target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
            </div>
          </header>

          <section className="cv-section">
            <h2 className="cv-section-title">Academic Profile</h2>
            {profile.aboutParagraphs.map((paragraph, idx) => (
              <p
                key={idx}
                className="cv-prose"
                style={{ marginBottom: idx === 0 ? '0.65rem' : 0 }}
              >
                {paragraph}
              </p>
            ))}
          </section>

          <section className="cv-section">
            <h2 className="cv-section-title">Research Interests</h2>
            <p className="cv-item-sub">{profile.researchInterests.join('  ·  ')}</p>
          </section>

          <section className="cv-section">
            <h2 className="cv-section-title">Education</h2>
            {profile.education.map((edu) => (
              <div key={edu.degree} className="cv-item">
                <div className="cv-item-row">
                  <span className="cv-item-title">{edu.degree}</span>
                  <span className="cv-item-date">{edu.status}</span>
                </div>
                <div className="cv-item-sub">{edu.institution}</div>
              </div>
            ))}
          </section>

          <section className="cv-section">
            <h2 className="cv-section-title">Academic Appointments &amp; Affiliations</h2>
            {profile.appointments.map((item) => (
              <div key={item.role} className="cv-item">
                <div className="cv-item-title">{item.role}</div>
                <div className="cv-item-sub">{item.organization}</div>
              </div>
            ))}
          </section>

          <section className="cv-section">
            <h2 className="cv-section-title">Research &amp; Publications (Google Scholar)</h2>
            <ol className="cv-pub-list">
              {publications.map((pub) => (
                <li key={pub.id}>
                  <span>
                    {pub.authors.map((author, idx) => {
                      const isSelf = author.toLowerCase().includes('jubakti anggoro');
                      return (
                        <React.Fragment key={`${author}-${idx}`}>
                          {isSelf ? <strong>{author}</strong> : author}
                          {idx < pub.authors.length - 1 ? ', ' : ''}
                        </React.Fragment>
                      );
                    })}
                    {' '}({pub.year}). &ldquo;{pub.title}.&rdquo; <em>{pub.venue}</em>
                    {pub.venueDetails ? `, ${pub.venueDetails}` : ''}.
                  </span>
                </li>
              ))}
            </ol>
          </section>

          {ongoingProjects.length > 0 && (
            <section className="cv-section">
              <h2 className="cv-section-title">Ongoing Projects</h2>
              {ongoingProjects.map((project) => (
                <div key={project.id} className="cv-item">
                  <div className="cv-item-row">
                    <span className="cv-item-title">{project.collaborator}</span>
                    <span className="cv-item-date">{project.period}</span>
                  </div>
                  <div className="cv-item-sub">{project.topic}</div>
                </div>
              ))}
            </section>
          )}

          <section className="cv-section" style={{ marginBottom: 0 }}>
            <h2 className="cv-section-title">Selected Activities &amp; International Engagements</h2>
            {activities.map((activity) => (
              <div key={activity.id} className="cv-item">
                <div className="cv-item-row">
                  <span className="cv-item-title">{activity.title}</span>
                  <span className="cv-item-date">
                    {activity.date} · {activity.location}
                  </span>
                </div>
                <div className="cv-item-sub">{activity.role}</div>
                {activity.presentationTitle && (
                  <div className="cv-item-sub" style={{ fontStyle: 'italic', marginTop: '0.15rem' }}>
                    {activity.presentationTitle}
                  </div>
                )}
              </div>
            ))}
          </section>
        </article>
      </div>
    </div>
  );
}
