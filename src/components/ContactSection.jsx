import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Check, Copy, FileText, Mail } from 'lucide-react';
import {
  GoogleScholarIcon,
  InstagramIcon,
  LinkedInIcon,
  OrcidIcon,
} from './icons/AcademicIcons';

const EDITORIAL_EASE = [0.22, 1, 0.36, 1];

export default function ContactSection({ profile, onOpenCv }) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(profile.email);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = profile.email;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = profile.email;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    }
  };

  const channels = [
    {
      name: 'Google Scholar',
      handle: 'Publications & Citation Index',
      url: profile.googleScholarUrl,
      icon: <GoogleScholarIcon size={18} />,
    },
    {
      name: 'ORCID',
      handle: profile.orcidId,
      url: profile.orcidUrl,
      icon: <OrcidIcon size={18} />,
    },
    {
      name: 'LinkedIn',
      handle: 'linkedin.com/in/jubaktianggoro',
      url: profile.linkedinUrl,
      icon: <LinkedInIcon size={18} />,
    },
    {
      name: 'Instagram',
      handle: '@jubakt',
      url: profile.instagramUrl,
      icon: <InstagramIcon size={18} />,
    },
  ];

  return (
    <section id="contact" className="editorial-section editorial-band-slate section-anchor">
      <div className="site-container">
        <div className="editorial-grid">
          <div className="section-rail">
            <div className="section-num">04 / CONTACT</div>
            <h2 className="section-heading">Contact &amp; Affiliation</h2>
            <p className="section-note">
              For academic correspondence, research collaboration, teaching inquiries, or
              conference invitations, please reach out via email or institutional profiles.
            </p>
          </div>

          <motion.div
            className="contact-grid"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
          >
            <div>
              <div className="affiliation-block">
                <div className="subblock-title">Institutional Affiliation</div>
                <address className="affiliation-lines" style={{ fontStyle: 'normal' }}>
                  <span>{profile.department}</span>
                  <span>Universitas Diponegoro</span>
                  <span className="affiliation-city">{profile.city}</span>
                </address>
              </div>

              <div className="email-block">
                <div className="subblock-title">Direct Correspondence</div>
                <a href={`mailto:${profile.email}`} className="email-address">
                  {profile.email}
                </a>
                <div className="email-actions">
                  <a href={`mailto:${profile.email}`} className="btn-ink btn-sm">
                    <Mail size={14} strokeWidth={1.75} />
                    <span>Send Email</span>
                  </a>
                  <button type="button" className="btn-outline btn-sm" onClick={handleCopyEmail}>
                    {copied ? <Check size={14} strokeWidth={2} /> : <Copy size={14} strokeWidth={1.75} />}
                    <span>{copied ? 'Email Copied' : 'Copy Address'}</span>
                  </button>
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
                        <div>
                          <div className="directory-name">{channel.name}</div>
                          <div className="directory-handle">{channel.handle}</div>
                        </div>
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
    </section>
  );
}
