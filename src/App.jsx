import React, { useEffect, useRef, useState } from 'react';
import Header from './components/Header';
import ProfileSection, { HeroSection } from './components/ProfileSection';
import PublicationsSection from './components/PublicationsSection';
import ActivitiesSection from './components/ActivitiesSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import CvModal from './components/CvModal';
import { academicData } from './data/academicData';
import seaVideoMobile from './assets/laut.mp4';
import seaVideoDesktop from './assets/web.mp4';

const SECTION_IDS = ['profile', 'publications', 'activities', 'contact'];

export default function App() {
  const [activeSection, setActiveSection] = useState('profile');
  const [cvModalOpen, setCvModalOpen] = useState(false);
  const [isLandscape, setIsLandscape] = useState(
    typeof window !== 'undefined' ? window.innerWidth >= window.innerHeight : true
  );
  const videoRef = useRef(null);

  useEffect(() => {
    const handleResize = () => {
      setIsLandscape(window.innerWidth >= window.innerHeight);
    };
    window.addEventListener('resize', handleResize);
    window.addEventListener('orientationchange', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('orientationchange', handleResize);
    };
  }, []);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(() => {});
    }
  }, [isLandscape]);

  useEffect(() => {
    const handleScroll = () => {
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 32;
      if (atBottom) {
        setActiveSection('contact');
        return;
      }

      const threshold = window.innerHeight * 0.35;
      let current = 'profile';

      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= threshold) {
          current = id;
        }
      }

      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  return (
    <div id="top" className="site-shell">
      {/* Single Ambient Coastal Video Background (web.mp4 for landscape, laut.mp4 for portrait) */}
      <div className="video-background-container no-print" aria-hidden="true">
        <video
          key={isLandscape ? 'landscape-ocean' : 'portrait-ocean'}
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          className="video-background"
        >
          <source src={isLandscape ? seaVideoDesktop : seaVideoMobile} type="video/mp4" />
          <source src={isLandscape ? '/web.mp4' : '/laut.mp4'} type="video/mp4" />
        </video>
      </div>

      <div className="site-foreground">
        <Header activeSection={activeSection} />

        <main>
          <HeroSection profile={academicData.profile} />

          <div className="content-flow">
            <ProfileSection profile={academicData.profile} />

            <PublicationsSection
              publications={academicData.publications}
              scholarMetrics={academicData.scholarMetrics}
              orcidUrl={academicData.profile.orcidUrl}
              ongoingProjects={academicData.ongoingProjects}
            />

            <ActivitiesSection
              activities={academicData.activities}
              quote={academicData.profile.quote}
              authorName={academicData.profile.fullName}
            />

            <ContactSection
              profile={academicData.profile}
              galleryPhotos={academicData.galleryPhotos}
              onOpenCv={() => setCvModalOpen(true)}
            />
          </div>
        </main>

        <Footer profile={academicData.profile} />
      </div>

      <CvModal
        isOpen={cvModalOpen}
        onClose={() => setCvModalOpen(false)}
        data={academicData}
      />
    </div>
  );
}
