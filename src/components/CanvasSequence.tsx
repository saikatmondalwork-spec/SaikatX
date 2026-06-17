import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface CanvasSequenceProps {
  frameCount: number;
  framePath: (index: number) => string;
}

export const CanvasSequence: React.FC<CanvasSequenceProps> = ({ frameCount, framePath }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    // Load images
    const images: HTMLImageElement[] = [];
    imagesRef.current = images;

    for (let i = 0; i < frameCount; i++) {
      const img = new Image();
      img.src = framePath(i + 1);
      images.push(img);
      img.onload = () => {
        // Render first frame when loaded
        if (i === 0) {
          renderFrame(0);
        }
      };
    }

    const renderFrame = (index: number) => {
      const img = imagesRef.current[index];
      if (img && img.complete) {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        
        const scale = Math.max(canvas.width / img.width, canvas.height / img.height);
        const x = (canvas.width / 2) - (img.width / 2) * scale;
        const y = (canvas.height / 2) - (img.height / 2) * scale;
        
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, x, y, img.width * scale, img.height * scale);
      }
    };

    const playhead = { frame: 0 };
    
    const trigger = ScrollTrigger.create({
      trigger: containerRef.current,
      start: 'top top',
      end: '+=400%', // 4 screen heights
      pin: true,
      scrub: 0.5,
      animation: gsap.to(playhead, {
        frame: frameCount - 1,
        snap: 'frame',
        ease: 'none',
        onUpdate: () => renderFrame(playhead.frame)
      }),
      onRefresh: () => renderFrame(playhead.frame),
    });

    const handleResize = () => {
      renderFrame(playhead.frame);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      trigger.kill();
    };
  }, [frameCount, framePath]);

  return (
    <div ref={containerRef} style={{ width: '100vw', height: '100vh', position: 'relative', overflow: 'hidden' }}>
      <canvas ref={canvasRef} style={{ display: 'block' }} />
      {/* Dark overlay gradient for better text readability */}
      <div style={{ 
        position: 'absolute', 
        top: 0, 
        left: 0, 
        width: '100%', 
        height: '100%', 
        pointerEvents: 'none', 
        background: 'radial-gradient(circle, rgba(3,7,18,0.2) 0%, rgba(3,7,18,0.8) 100%)' 
      }} />
    </div>
  );
};
