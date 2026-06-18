import { useState, useCallback, useEffect, useRef } from 'react';
import LineCanvas from './components/LineCanvas';
import Wordmark from './components/Wordmark';
import StatusCorner from './components/StatusCorner';
import GlassNavbar from './components/GlassNavbar';
import ObjectiveSection from './components/ObjectiveSection';
import ZonesSection from './components/ZonesSection';


/**
 * App Component
 *
 * Scroll-driven zoom into the glowing "X" in NEXORA,
 * revealing the About text that emerges smoothly from the center.
 *
 * Performance: scroll transforms are applied via refs + rAF
 * (no React state updates on scroll) for 60fps smoothness.
 */
const App = () => {
  const [glowVisible, setGlowVisible] = useState(false);
  const [imageVisible, setImageVisible] = useState(false);
  const [wordmarkVisible, setWordmarkVisible] = useState(false);
  const [tagsVisible, setTagsVisible] = useState(false);
  const [navVisible, setNavVisible] = useState(false);

  // Animation Refs
  const heroRef = useRef(null);
  const overlayRef = useRef(null);
  const aboutSubRef = useRef(null);
  const aboutDescRef = useRef(null);
  const cursorGlowRef = useRef(null);
  const rafRef = useRef(null);
  const currentProgress = useRef(0);
  const targetProgress = useRef(0);

  const handleAnimationComplete = useCallback(() => {
    setGlowVisible(true);
    setTimeout(() => {
      setImageVisible(true);
      setTimeout(() => {
        setWordmarkVisible(true);
        setTimeout(() => {
          setTagsVisible(true);
        }, 600);
      }, 700);
    }, 300);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const viewportH = window.innerHeight;
      const zoomRange = viewportH * 2;
      targetProgress.current = Math.min(1, Math.max(0, scrollY / zoomRange));
      setNavVisible(targetProgress.current > 0.03);
    };

    // Cursor glow tracking on hero — uses transform for GPU acceleration
    const handleMouseMove = (e) => {
      if (cursorGlowRef.current) {
        cursorGlowRef.current.style.transform = `translate(${e.clientX - 175}px, ${e.clientY - 175}px) translateZ(0)`;
        cursorGlowRef.current.style.opacity = '1';
      }
    };

    const handleMouseLeave = () => {
      if (cursorGlowRef.current) {
        cursorGlowRef.current.style.opacity = '0';
      }
    };

    const animate = () => {
      const lerp = 0.07;
      const diff = targetProgress.current - currentProgress.current;

      if (Math.abs(diff) > 0.0005) {
        currentProgress.current += diff * lerp;
      } else {
        currentProgress.current = targetProgress.current;
      }

      const p = currentProgress.current;

      // Hero zoom + fade
      if (heroRef.current) {
        const scale = 1 + p * 14;
        const opacity = p < 0.5 ? 1 : 1 - (p - 0.5) / 0.5;
        heroRef.current.style.transform = `scale(${scale}) translateZ(0)`;
        heroRef.current.style.opacity = opacity;
      }

      // Background overlay
      if (overlayRef.current) {
        const overlayOpacity = p > 0.4 ? Math.min(1, (p - 0.4) / 0.3) : 0;
        overlayRef.current.style.opacity = overlayOpacity;
      }

      // About text elements — staggered fade-in from center
      // Each starts at a different scroll point for a cascading reveal
      const applyReveal = (ref, startAt, duration = 0.15) => {
        if (!ref.current) return;
        const t = p < startAt ? 0 : Math.min(1, (p - startAt) / duration);
        // Smooth ease-out
        const eased = 1 - Math.pow(1 - t, 3);
        ref.current.style.opacity = eased;
        ref.current.style.transform = `translateY(${(1 - eased) * 30}px) scale(${0.92 + eased * 0.08})`;
      };

      applyReveal(aboutSubRef, 0.55, 0.2);
      applyReveal(aboutDescRef, 0.65, 0.2);

      rafRef.current = requestAnimationFrame(animate);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    rafRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <>
      <GlassNavbar visible={navVisible} />

      {/* Scroll spacer: 3x viewport to drive the zoom */}
      <div style={{ height: '300vh' }}>
        {/* Sticky hero — stays in view during zoom */}
        <div className="sticky top-0 h-screen overflow-hidden">
          <section
            ref={heroRef}
            id="hero-section"
            className="w-full h-full relative flex items-center justify-center"
            style={{
              transformOrigin: '48% 48%',
              willChange: 'transform, opacity',
            }}
          >
            <div className="bg-grid absolute inset-0" />
            <LineCanvas onAnimationComplete={handleAnimationComplete} />

            {/* Cursor-following glow */}
            <div
              ref={cursorGlowRef}
              className="fixed top-0 left-0 w-[350px] h-[350px] rounded-full pointer-events-none z-[5] opacity-0"
              style={{
                background: 'radial-gradient(circle, rgba(0,212,216,0.10) 0%, transparent 70%)',
                transition: 'opacity 0.4s ease',
                willChange: 'transform, opacity',
              }}
            />

            <div
              id="center-glow"
              className={`center-glow absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
                          w-[560px] h-[260px] rounded-[50%] pointer-events-none
                          transition-opacity duration-1000 ease-in-out
                          ${glowVisible ? 'opacity-100' : 'opacity-0'}`}
            />

            <Wordmark visible={wordmarkVisible} tagsVisible={tagsVisible} imageVisible={imageVisible} />
            <StatusCorner />
          </section>

          {/* Light overlay that fades in during zoom */}
          <div
            ref={overlayRef}
            className="absolute inset-0 pointer-events-none z-[50]"
            style={{ backgroundColor: '#edf3f7', opacity: 0 }}
          />

          {/* About text emerging from center of X */}
          <div className="absolute inset-0 z-[60] flex items-center justify-center pointer-events-none">
            <div className="text-center px-8 max-w-4xl select-none">
              <p
                ref={aboutSubRef}
                className="font-barlow text-[clamp(28px,4vw,48px)] italic font-light leading-relaxed text-text-dark max-w-3xl mx-auto"
                style={{ opacity: 0, transform: 'translateY(30px) scale(0.92)', willChange: 'transform, opacity' }}
              >
                Where minds and machines connect.
              </p>
              <p
                ref={aboutDescRef}
                className="font-barlow text-[clamp(16px,2vw,24px)] leading-relaxed text-text-mid max-w-4xl mx-auto mt-6"
                style={{ opacity: 0, transform: 'translateY(30px) scale(0.92)', willChange: 'transform, opacity' }}
              >
                Ministry of Higher Education and Scientific Research (MoHESR) emphasizes the importance of integrating Artificial Intelligence into higher education, encouraging institutions to adopt AI-driven approaches
              </p>
            </div>
          </div>
        </div>
      </div>

      <ObjectiveSection />
      <ZonesSection />

      {/* Scroll-to-Top Button */}
      {navVisible && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-8 right-8 z-[100] w-12 h-12 rounded-full bg-white/60 backdrop-blur-md border border-gray-200/60 shadow-lg hover:shadow-xl flex items-center justify-center text-text-dark hover:text-cyan-nexora transition-all duration-300 hover:-translate-y-1 group"
          aria-label="Scroll to top"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="group-hover:animate-bounce"><path d="m18 15-6-6-6 6" /></svg>
        </button>
      )}
    </>
  );
};

export default App;
