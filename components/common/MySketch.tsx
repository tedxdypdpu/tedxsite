'use client';

import dynamic from 'next/dynamic';
import { useEffect, useRef, useState } from 'react';
import { Bebas_Neue } from 'next/font/google';
import gsap from 'gsap';

const bebas_neue = Bebas_Neue({
  subsets: ['latin'],
  weight: ['400',],
});

// Load react-p5 only on client side
const Sketch = dynamic(() => import('react-p5').then((mod) => mod.default), {
  ssr: false,
});

const FullScreenSketch = () => {
  const spacing = 20;
  const dotSize = 8;
  let cols: number;
  let rows: number;
  const progressCounterRef = useRef<HTMLDivElement | null>(null);
  const blackScreenRef = useRef<HTMLDivElement | null>(null);

  const [windowSize, setWindowSize] = useState({
    width: typeof window !== 'undefined' ? window.innerWidth : 800,
    height: typeof window !== 'undefined' ? window.innerHeight : 600,
  });

  // Simulated progress state (0 to 100)
  const [progress, setProgress] = useState(0);
  const [blackScreenShown, setBlackScreenShown] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Simulate progress increment
  useEffect(() => {
    if (progress < 100) {
      const timer = setTimeout(() => {
        setProgress((prev) => Math.min(prev + Math.random() * 7 + 2, 100));
      }, 90);

      return () => clearTimeout(timer);
    }
  }, [progress]);

  // Animate the progressCounterRef from bottom to up as progress increases
  useEffect(() => {
    if (progressCounterRef.current) {
      // We'll move from bottom: 0 (progress 0) to bottom: 40vh (progress 100)
      // You can adjust 40vh to whatever "up" you want
      const minBottom = 0; // px
      const maxBottom = window.innerHeight * 0.4; // 40vh in px
      const newBottom = minBottom + (maxBottom - minBottom) * (progress / 100);

      gsap.to(progressCounterRef.current, {
        bottom: newBottom,
        duration: 0.5,
        ease: 'power2.out',
      });
    }
  }, [progress]);

  // Animate black screen in when progress reaches 100 (swipe up from bottom)
  useEffect(() => {
    if (progress >= 100 && blackScreenRef.current && !blackScreenShown) {
      setBlackScreenShown(true);
      gsap.to(blackScreenRef.current, {
        height: `${progress}%`,
        duration: 0.7,
        ease: 'power1.in',
        pointerEvents: 'auto',
      });
    }
  }, [progress, blackScreenShown]);

  const setup = (p5: any, canvasParentRef: Element) => {
    p5.createCanvas(window.innerWidth, window.innerHeight).parent(canvasParentRef);
    p5.noStroke();
  };

  const draw = (p5: any) => {
    p5.background(0);
    // Use Math.ceil and add +1 to ensure full coverage on right and bottom
    cols = Math.ceil(p5.width / spacing) + 1;
    rows = Math.ceil(p5.height / spacing) + 1;

    // Subtle drifting background dots
    p5.fill(255, 50, 50);
    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        const px = x * spacing + spacing / 2 + Math.sin((p5.frameCount + x * 10) * 0.005) * 2;
        const py = y * spacing + spacing / 2 + Math.cos((p5.frameCount + y * 10) * 0.005) * 2;
        // Only draw dots that are within the visible canvas area
        if (px - dotSize / 2 > p5.width || py - dotSize / 2 > p5.height) continue;
        const wave = Math.sin((p5.frameCount * 0.08) + (x + y) * 0.3);
        const pulse = p5.map(wave, 1, -1, 4, dotSize * 0.1);
        p5.ellipse(px, py, pulse);
      }
    }

    // Red glowing X
    const xOffset = cols * 0;

    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        const px = x * spacing + spacing / 2;
        const py = y * spacing + spacing / 2;
        // Only draw dots that are within the visible canvas area
        if (px - dotSize / 2 > p5.width || py - dotSize / 2 > p5.height) continue;
        const d1 = Math.abs((x - xOffset) - y);
        const d2 = Math.abs((x - xOffset) - (rows - y));
        if (d1 < 4 || d2 < 4) {
          const wave = Math.sin((p5.frameCount * 0.08) + (x + y) * 0.3);
          const pulse = p5.map(wave, -1, 1, 4, dotSize * 1.5);
          p5.fill(255, 0, 0, 30);
          p5.ellipse(px, py, pulse + 10);
          p5.fill(255, 0, 0, 100);
          p5.ellipse(px, py, pulse + 4);
          p5.fill(255, 50, 50);
          p5.ellipse(px, py, pulse);
        }
      }
    }
  };

  // Progress bar component
  const ProgressBar = ({ percent }: { percent: number }) => (
    <div
      style={{
        width: '100%',
        maxWidth: 420,
        height: 12,
        background: 'rgba(255,255,255,0.10)',
        borderRadius: 8,
        overflow: 'hidden',
        margin: '0 auto',
        marginTop: 18,
        boxShadow: '0 1.5px 8px 0 #ff1a1a22',
      }}
    >
      <div
        style={{
          width: `${percent}%`,
          height: '100%',
          background: 'linear-gradient(90deg, #ff1a1a 0%, #ff4d4d 100%)',
          borderRadius: 8,
          transition: 'width 0.22s cubic-bezier(.68,-0.55,.27,1.55)',
          boxShadow: '0 0 8px 1px #ff1a1a44',
        }}
      />
    </div>
  );

  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 100 }} className='fixed-elem'>
      <video
        src="/video/loading.mp4"
        autoPlay
        loop
        muted
        playsInline
        controls={false}
        preload="auto"
        id='bg-video'
        poster="/images/loading-preview.webp"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          zIndex: 100,
        }}
      >
        {/* Provide a fallback message for unsupported browsers */}
        Your browser does not support the video tag.
      </video>
      {/* Overlay with percent progress at bottom */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 101,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-end',
          alignItems: 'center',
          pointerEvents: 'none',
          background: 'rgba(20, 20, 30, 0.18)',
          backdropFilter: 'blur(2.2px) saturate(1.1)',
          WebkitBackdropFilter: 'blur(2.2px) saturate(1.1)',
        }}
      >
        <div
          style={{
            width: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            marginBottom: '4.5vh',
            pointerEvents: 'auto',
            userSelect: 'none',
          }}
        >
          <div
            className={`${bebas_neue.className} text-red-600 text-9xl font-black absolute right-10`}
            ref={progressCounterRef}
            style={{
              // Start at bottom: 0, will be animated by gsap
              bottom: 0,
              // Keep translateY for vertical centering
              transform: 'translateY(0%)',
            }}
          >
            {Math.floor(progress)}%
          </div>
        </div>
      </div>
      {/* Black screen overlay at the end */}
      <div
        ref={blackScreenRef}
        style={{
          position: 'fixed',
          left: 0,
          right: 0,
          bottom: 0,
          height: 0,
          zIndex: 200,
          background: '#000',
          pointerEvents: 'none',
          transition: 'height 1.7s cubic-bezier(.68,-0.55,.27,1.55)',
        }}
      />
    </div>
  );
};

export default FullScreenSketch;
