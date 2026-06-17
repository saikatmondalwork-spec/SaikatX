import React, { useEffect, useRef } from 'react';
import { AudioPlayer } from './AudioPlayer';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const AboutSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!textRef.current) return;
    
    gsap.fromTo(
      textRef.current.children,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        stagger: 0.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
        }
      }
    );
  }, []);

  return (
    <section ref={sectionRef} style={{ padding: '8rem 2rem', maxWidth: '1200px', margin: '0 auto', position: 'relative' }}>
      <h2 className="glow-text" style={{ fontSize: '3rem', textAlign: 'center', marginBottom: '4rem' }}>
        About Me
      </h2>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem', alignItems: 'center' }}>
        {/* Bio and Experience */}
        <div ref={textRef} style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <div className="glass" style={{ padding: '2rem' }}>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--accent)' }}>Bio</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>
              Dynamic, self-taught Web Developer and AI Enthusiast with a strong foundation in modern web technologies and Generative AI. 
              Currently leveraging a highly productive gap period to engineer robust projects and deliver high-quality freelance solutions remotely.
            </p>
          </div>
          
          <div className="glass glowing-border" style={{ padding: '2rem' }}>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--accent)' }}>Experience</h3>
            <div style={{ borderLeft: '2px solid var(--glass-border)', paddingLeft: '1.5rem', position: 'relative' }}>
              <div style={{ position: 'absolute', left: '-6px', top: '0', width: '10px', height: '10px', borderRadius: '50%', background: 'var(--accent)', boxShadow: '0 0 10px var(--accent-glow)' }} />
              <h4 style={{ fontSize: '1.2rem', marginBottom: '0.25rem' }}>Self-Development & Project Building Phase</h4>
              <p style={{ color: 'var(--accent)', fontSize: '0.9rem', marginBottom: '1rem' }}>2023 – Present</p>
              <ul style={{ color: 'var(--text-secondary)', paddingLeft: '1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <li>Architected responsive web applications using React.js, JavaScript, HTML, and CSS.</li>
                <li>Integrated cutting-edge Generative AI tools (ChatGPT, Claude) to optimize workflows.</li>
                <li>Executed diverse freelance projects requiring versatile remote capabilities.</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Audio Player */}
        <div style={{ padding: '1rem' }}>
          <AudioPlayer />
        </div>
      </div>
    </section>
  );
};
