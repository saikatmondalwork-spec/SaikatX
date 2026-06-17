import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ExternalLink } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    title: 'AI Workflow Automator',
    description: 'A tool integrating ChatGPT and Claude APIs to automate repetitive coding tasks and data entry.',
    tags: ['React', 'Python', 'Generative AI'],
    github: '#',
    demo: '#'
  },
  {
    title: 'Futuristic Dashboard',
    description: 'A dark-themed, glassmorphic analytics dashboard with real-time data visualization.',
    tags: ['React', 'CSS Modules', 'Three.js'],
    github: '#',
    demo: '#'
  },
  {
    title: 'Remote Assistant Toolkit',
    description: 'A spreadsheet management and virtual assistant platform integrated with Google Sheets.',
    tags: ['JavaScript', 'Google Apps Script', 'HTML/CSS'],
    github: '#',
    demo: '#'
  }
];

export const ProjectsSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const validCards = cardsRef.current.filter(Boolean);
    if (validCards.length === 0) return;

    gsap.fromTo(
      validCards,
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
        }
      }
    );
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>, index: number) => {
    const card = cardsRef.current[index];
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateX = ((y - centerY) / centerY) * -10;
    const rotateY = ((x - centerX) / centerX) * 10;

    gsap.to(card, {
      rotateX,
      rotateY,
      duration: 0.5,
      ease: 'power2.out',
      transformPerspective: 1000,
      transformOrigin: 'center'
    });
  };

  const handleMouseLeave = (index: number) => {
    const card = cardsRef.current[index];
    if (!card) return;
    
    gsap.to(card, {
      rotateX: 0,
      rotateY: 0,
      duration: 0.5,
      ease: 'power2.out'
    });
  };

  return (
    <section ref={sectionRef} style={{ padding: '8rem 2rem', maxWidth: '1200px', margin: '0 auto' }}>
      <h2 className="glow-text" style={{ fontSize: '3rem', textAlign: 'center', marginBottom: '4rem' }}>
        Selected Works
      </h2>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '3rem' }}>
        {projects.map((project, index) => (
          <div
            key={index}
            ref={(el) => { if (el) cardsRef.current[index] = el; }}
            onMouseMove={(e) => handleMouseMove(e, index)}
            onMouseLeave={() => handleMouseLeave(index)}
            className="glass"
            style={{
              padding: '2rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '1.5rem',
              transition: 'box-shadow 0.3s ease',
              cursor: 'pointer',
              willChange: 'transform'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.boxShadow = '0 0 30px var(--accent-glow)';
              e.currentTarget.style.borderColor = 'rgba(157, 240, 40, 0.5)';
            }}
            onMouseOut={(e) => {
              if(!e.currentTarget.matches(':hover')) {
                e.currentTarget.style.boxShadow = 'none';
                e.currentTarget.style.borderColor = 'var(--glass-border)';
              }
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '8px', background: 'var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 15px var(--accent-glow)' }}>
                <span style={{ color: '#fff', fontWeight: 'bold' }}>P{index + 1}</span>
              </div>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <a href={project.github} target="_blank" rel="noreferrer" style={{ color: 'var(--text-secondary)' }} onMouseEnter={e => e.currentTarget.style.color='var(--accent)'} onMouseLeave={e => e.currentTarget.style.color='var(--text-secondary)'}>
                  <FaGithub size={20} />
                </a>
                <a href={project.demo} target="_blank" rel="noreferrer" style={{ color: 'var(--text-secondary)' }} onMouseEnter={e => e.currentTarget.style.color='var(--accent)'} onMouseLeave={e => e.currentTarget.style.color='var(--text-secondary)'}>
                  <ExternalLink size={20} />
                </a>
              </div>
            </div>
            
            <div>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem', color: '#fff' }}>{project.title}</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>{project.description}</p>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: 'auto' }}>
              {project.tags.map(tag => (
                <span key={tag} style={{ fontSize: '0.8rem', padding: '0.25rem 0.75rem', borderRadius: '12px', background: 'rgba(157, 240, 40, 0.1)', color: 'var(--accent)', border: '1px solid rgba(157, 240, 40, 0.2)' }}>
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
