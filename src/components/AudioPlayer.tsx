import React, { useState, useRef, useEffect } from 'react';
import { FaPlay, FaPause, FaMusic } from 'react-icons/fa';
import songFile from '../assets/song.mp3';

export const AudioPlayer: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);
  
  const togglePlay = () => {
    if (!audioRef.current) return;
    
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const duration = audioRef.current.duration;
      setProgress((current / duration) * 100);
    }
  };

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!audioRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percentage = x / rect.width;
    audioRef.current.currentTime = percentage * audioRef.current.duration;
  };

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    
    audio.addEventListener('ended', () => setIsPlaying(false));
    return () => audio.removeEventListener('ended', () => setIsPlaying(false));
  }, []);

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: '1.5rem',
      padding: '2rem',
      borderRadius: '16px',
      background: 'var(--glass-bg)',
      border: '1px solid var(--glass-border)',
      boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Decorative waveform background */}
      <div style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        width: '100%',
        height: '40%',
        background: 'linear-gradient(180deg, transparent, rgba(157, 240, 40, 0.05))',
        pointerEvents: 'none',
        zIndex: 0
      }} />

      <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', zIndex: 1 }}>
        {/* Cover Art / Icon */}
        <div style={{
          width: '80px',
          height: '80px',
          borderRadius: '12px',
          background: 'var(--accent)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: isPlaying ? '0 0 20px var(--accent-glow)' : 'none',
          transition: 'all 0.3s ease',
          animation: isPlaying ? 'pulse 2s infinite' : 'none',
        }}>
          <FaMusic size={32} color="#000" />
        </div>

        {/* Song Info */}
        <div style={{ flex: 1 }}>
          <p style={{ color: 'var(--accent)', fontSize: '0.8rem', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '0.25rem' }}>Now Playing</p>
          <h3 style={{ fontSize: '1.5rem', color: 'var(--text-primary)', margin: 0, fontWeight: 600 }}>Let Him Cook</h3>
          <p style={{ color: 'var(--text-secondary)', margin: 0, fontSize: '0.95rem' }}>XNIMXS</p>
        </div>

        {/* Play/Pause Button */}
        <button 
          onClick={togglePlay}
          style={{
            width: '50px',
            height: '50px',
            borderRadius: '50%',
            background: 'var(--accent)',
            border: 'none',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            transition: 'transform 0.2s',
            boxShadow: '0 4px 15px var(--accent-glow)',
          }}
          onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
          onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
        >
          {isPlaying ? <FaPause size={20} color="#000" /> : <FaPlay size={20} color="#000" style={{ marginLeft: '4px' }} />}
        </button>
      </div>

      {/* Progress Bar */}
      <div style={{ zIndex: 1 }}>
        <div 
          onClick={handleSeek}
          style={{
            width: '100%',
            height: '6px',
            background: 'rgba(255,255,255,0.1)',
            borderRadius: '4px',
            cursor: 'pointer',
            position: 'relative',
            overflow: 'hidden'
          }}
        >
          <div style={{
            position: 'absolute',
            top: 0,
            left: 0,
            height: '100%',
            width: `${progress}%`,
            background: 'var(--accent)',
            borderRadius: '4px',
            transition: 'width 0.1s linear'
          }} />
        </div>
      </div>

      {/* Hidden Audio Element */}
      <audio 
        ref={audioRef} 
        src={songFile} 
        onTimeUpdate={handleTimeUpdate}
      />
    </div>
  );
};

// Add keyframes for pulse effect directly into the document
const style = document.createElement('style');
style.textContent = `
  @keyframes pulse {
    0% { box-shadow: 0 0 0 0 rgba(157, 240, 40, 0.4); }
    70% { box-shadow: 0 0 0 15px rgba(157, 240, 40, 0); }
    100% { box-shadow: 0 0 0 0 rgba(157, 240, 40, 0); }
  }
`;
document.head.appendChild(style);
