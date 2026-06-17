import React, { useState, useEffect } from 'react';
import { MessageCircle, X, Mail } from 'lucide-react';
import { FaGithub, FaLinkedin, FaInstagram, FaDribbble } from 'react-icons/fa';
import gsap from 'gsap';

export const ContactFloatingButton: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleModal = () => {
    setIsOpen(!isOpen);
  };

  useEffect(() => {
    // Animation for modal when it opens
    if (isOpen) {
      gsap.fromTo('.contact-modal', 
        { opacity: 0, scale: 0.8, y: 50 }, 
        { opacity: 1, scale: 1, y: 0, duration: 0.4, ease: 'back.out(1.7)' }
      );
    }
  }, [isOpen]);

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={toggleModal}
        style={{
          position: 'fixed',
          bottom: '2rem',
          right: '2rem',
          width: '60px',
          height: '60px',
          borderRadius: '50%',
          background: 'var(--accent)',
          border: 'none',
          color: '#fff',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 0 20px var(--accent-glow)',
          zIndex: 100,
          transition: 'transform 0.3s ease',
        }}
        onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
        onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
      >
        {isOpen ? <X size={28} /> : <MessageCircle size={28} />}
      </button>

      {/* Glassmorphic Modal */}
      {isOpen && (
        <div 
          className="contact-modal glass glowing-border"
          style={{
            position: 'fixed',
            bottom: '6rem',
            right: '2rem',
            width: '320px',
            padding: '2rem',
            zIndex: 99,
            display: 'flex',
            flexDirection: 'column',
            gap: '1.5rem'
          }}
        >
          <h3 style={{ fontSize: '1.5rem', margin: 0, color: '#fff' }}>Let's Connect</h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', margin: 0 }}>
            Feel free to reach out for collaborations or just a friendly hello!
          </p>
          
          <a href="mailto:saikatmondal.work@gmail.com" 
             style={{
               display: 'flex', alignItems: 'center', gap: '1rem',
               background: 'rgba(157, 240, 40, 0.1)', padding: '1rem',
               borderRadius: '12px', border: '1px solid rgba(157, 240, 40, 0.3)',
               color: '#fff', transition: 'all 0.2s'
             }}
             onMouseEnter={(e) => { e.currentTarget.style.background = 'var(--accent)'; }}
             onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(157, 240, 40, 0.1)'; }}
          >
            <Mail size={20} />
            <span>Email Me</span>
          </a>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem' }}>
            <SocialIcon href="https://github.com/saikatmondalwork-spec" icon={<FaGithub size={20} />} />
            <SocialIcon href="https://www.linkedin.com/in/saikat-mondal-1a713640a/" icon={<FaLinkedin size={20} />} />
            <SocialIcon href="https://dribbble.com/saikatmondal-work" icon={<FaDribbble size={20} />} />
            <SocialIcon href="https://www.instagram.com/saikatxcore/?__pwa=1" icon={<FaInstagram size={20} />} />
          </div>
        </div>
      )}
    </>
  );
};

const SocialIcon: React.FC<{ href: string, icon: React.ReactNode }> = ({ href, icon }) => (
  <a href={href} target="_blank" rel="noreferrer"
    style={{
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      width: '100%', aspectRatio: '1', borderRadius: '12px',
      background: 'rgba(255, 255, 255, 0.05)', color: 'var(--text-primary)',
      transition: 'all 0.2s'
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.background = 'var(--accent)';
      e.currentTarget.style.color = '#fff';
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)';
      e.currentTarget.style.color = 'var(--text-primary)';
    }}
  >
    {icon}
  </a>
);
