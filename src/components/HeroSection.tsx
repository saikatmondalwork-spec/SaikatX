import React, { useEffect, useRef } from 'react';
import { Mail } from 'lucide-react';
import { FaGithub, FaLinkedin, FaInstagram, FaFacebook, FaDribbble } from 'react-icons/fa';
import gsap from 'gsap';

export const HeroSection: React.FC = () => {
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Entrance animation for the hero content
    gsap.fromTo(
      contentRef.current,
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 1.5, ease: 'power3.out', delay: 0.5 }
    );
  }, []);

  return (
    <section style={{ position: 'relative', width: '100%', height: '100vh' }}>
      {/* Floating UI Overlay */}
      <div 
        ref={contentRef}
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          zIndex: 10,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          pointerEvents: 'none', // Allow scrolling through the div
        }}
      >
        <div className="glass glowing-border" style={{ padding: '3rem 4rem', pointerEvents: 'auto' }}>
          <h1 className="glow-text" style={{ fontSize: '4rem', marginBottom: '0.5rem', lineHeight: 1.2 }}>
            Saikat Mondal
          </h1>
          <p style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', marginBottom: '2rem', letterSpacing: '2px', textTransform: 'uppercase' }}>
            Web Developer & AI Specialist
          </p>

          <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center' }}>
            <SocialLink href="https://github.com/saikatmondalwork-spec" icon={<FaGithub size={24} />} />
            <SocialLink href="https://www.linkedin.com/in/saikat-mondal-1a713640a/" icon={<FaLinkedin size={24} />} />
            <SocialLink href="mailto:saikatmondal.work@gmail.com" icon={<Mail size={24} />} />
            <SocialLink href="https://dribbble.com/saikatmondal-work" icon={<FaDribbble size={24} />} />
            <SocialLink href="https://www.instagram.com/saikatxcore/?__pwa=1" icon={<FaInstagram size={24} />} />
            <SocialLink href="https://www.facebook.com/profile.php?id=100049928273100" icon={<FaFacebook size={24} />} />
          </div>
        </div>
      </div>
    </section>
  );
};

const SocialLink: React.FC<{ href: string; icon: React.ReactNode }> = ({ href, icon }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="social-link"
    style={{
      color: 'var(--text-primary)',
      transition: 'all 0.3s ease',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: '48px',
      height: '48px',
      borderRadius: '50%',
      background: 'rgba(255, 255, 255, 0.05)',
      border: '1px solid rgba(255, 255, 255, 0.1)',
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.background = 'var(--accent)';
      e.currentTarget.style.transform = 'translateY(-5px)';
      e.currentTarget.style.boxShadow = '0 10px 20px var(--accent-glow)';
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)';
      e.currentTarget.style.transform = 'translateY(0)';
      e.currentTarget.style.boxShadow = 'none';
    }}
  >
    {icon}
  </a>
);
