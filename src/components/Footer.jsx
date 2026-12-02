import React from 'react';

export default function Footer({ profile }) {
  return (
    <footer className="site-footer">
      <div className="site-container footer-inner">
        <div className="footer-left">
          {profile.fullName} | {profile.department}, Universitas Diponegoro
        </div>

        <div className="footer-right">
          <a href={profile.orcidUrl} target="_blank" rel="noopener noreferrer">
            ORCID {profile.orcidId}
          </a>
          <a href="#top">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
