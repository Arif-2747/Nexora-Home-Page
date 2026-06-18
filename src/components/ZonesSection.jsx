/**
 * ZonesSection Component
 *
 * Displays the 4 Nexora zones in a horizontal card grid
 * with images, descriptions, and scroll-triggered animations.
 */
import { useEffect, useRef, useState, useCallback } from 'react';
import ideaZoneImg from '../assets/Idea Zone.png';
import learningZoneImg from '../assets/Learning Zone.png';
import devOpsZoneImg from '../assets/DevOps Zone.png';
import experienceZoneImg from '../assets/Experience Zone.png';
import DevOpsModal from './DevlopmentZoneModal';
import IdeaZoneModal from './IdeaZoneModal';
import LearningZoneModal from './LearningZoneModal';
import ExperienceZoneModal from './ExperienceZoneModal';

const ZONES = [
  {
    title: 'Idea Zone',
    image: ideaZoneImg,
    description:
      'Acting as a creative hub, this zone will provide a conducive environment for brainstorming, ideation, and collaboration between students and faculty to generate innovative AI concepts and project ideas.',
    quote: '"Real learning comes about when the competitive spirit has ceased." – Jiddu Krishnamurti',
    accent: 'from-amber-400/20 to-orange-400/10',
    border: 'hover:border-amber-400/50',
    glow: 'group-hover:shadow-amber-400/10',
  },
  {
    title: 'Learning Zone',
    image: learningZoneImg,
    description:
      'This interactive space enables students to learn core AI concepts and emerging technologies such as Agentic AI, Digital Twins, AI Ethics, and Generative AI tools through experiential interactions with AI Avatars and dedicated learning kiosks.',
    quote: '"The real danger is not that computers will begin to think like men, but that men will begin to think like computers." – Sydney J. Harris',
    accent: 'from-blue-400/20 to-indigo-400/10',
    border: 'hover:border-blue-400/50',
    glow: 'group-hover:shadow-blue-400/10',
  },
  {
    title: 'Development Zone',
    image: devOpsZoneImg,
    description:
      'Equipped with high-performance computing systems and cloud-based infrastructure, this zone supports the development and deployment of new AI use cases, serving as the technical backbone of the Center for Intelligent Systems at MAHE Dubai.',
    quote: '"The best code is no code at all." – Jeff Atwood',
    accent: 'from-violet-400/20 to-purple-400/10',
    border: 'hover:border-violet-400/50',
    glow: 'group-hover:shadow-violet-400/10',
  },
  {
    title: 'Experience Zone',
    image: experienceZoneImg,
    description:
      'This showcase area exhibits developed AI use cases and provides a venue for organizing workshops, webinars, and technology demonstrations. It will function as a bridge between academia and industry by promoting visibility for student and faculty innovations.',
    quote: '"Geometric LED strips and glowing wall accents create a futuristic atmosphere designed to inspire and engage."',
    accent: 'from-emerald-400/20 to-teal-400/10',
    border: 'hover:border-emerald-400/50',
    glow: 'group-hover:shadow-emerald-400/10',
  },
];

const ZonesSection = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isIdeaModalOpen, setIsIdeaModalOpen] = useState(false);
  const [isLearningModalOpen, setIsLearningModalOpen] = useState(false);
  const [isExperienceModalOpen, setIsExperienceModalOpen] = useState(false);
  const headingRef = useRef(null);
  const cardRefs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );

    [headingRef.current, ...cardRefs.current]
      .filter(Boolean)
      .forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  // 3D tilt handler for zone cards
  const handleCardMouseMove = useCallback((e, cardEl) => {
    const rect = cardEl.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -6;
    const rotateY = ((x - centerX) / centerX) * 6;
    cardEl.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
  }, []);

  const handleCardMouseLeave = useCallback((cardEl) => {
    cardEl.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg) translateY(0)';
  }, []);

  return (
    <section
      id="zones"
      className="relative bg-bg px-6 py-24 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="bg-grid absolute inset-0 opacity-40" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] rounded-full bg-cyan-nexora/[0.04] blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Heading */}
        <h2
          ref={headingRef}
          className="reveal-item font-rajdhani text-[clamp(40px,6vw,68px)] font-bold leading-[1.05] text-text-dark text-center mb-14"
        >
          Zones
        </h2>

        {/* 4 Zone Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {ZONES.map((zone, i) => (
            <div
              key={i}
              ref={(el) => (cardRefs.current[i] = el)}
              onClick={() => {
                if (zone.title === 'Development Zone') setIsModalOpen(true);
                if (zone.title === 'Idea Zone') setIsIdeaModalOpen(true);
                if (zone.title === 'Learning Zone') setIsLearningModalOpen(true);
                if (zone.title === 'Experience Zone') setIsExperienceModalOpen(true);
              }}
              onMouseMove={(e) => handleCardMouseMove(e, e.currentTarget)}
              onMouseLeave={(e) => handleCardMouseLeave(e.currentTarget)}
              className={`reveal-item group relative bg-white/50 backdrop-blur-sm border border-gray-200/50 ${zone.border} rounded-2xl overflow-hidden 
                         cursor-pointer
                         hover:shadow-xl ${zone.glow} transition-shadow duration-300`}
              style={{ transitionDelay: `${150 + i * 100}ms`, transition: 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.4s ease' }}
            >
              {/* Gradient accent blob */}
              <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${zone.accent} opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`} />

              {/* Image */}
              {zone.image && (
                <div className="relative z-10 w-full h-40 overflow-hidden">
                  <img
                    src={zone.image}
                    alt={zone.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              )}

              {/* Content */}
              <div className="relative z-10 p-6">
                <h3 className="font-rajdhani text-[clamp(20px,2.5vw,26px)] font-bold text-text-dark mb-2">
                  {zone.title}
                </h3>

                {zone.description && (
                  <p className="font-barlow text-[13px] font-light leading-relaxed text-text-mid mb-3">
                    {zone.description}
                  </p>
                )}

                {zone.quote && (
                  <blockquote className="font-barlow text-[12px] italic text-text-mid/70 border-l-2 border-cyan-nexora/40 pl-3">
                    {zone.quote}
                  </blockquote>
                )}

                {!zone.image && !zone.description && (
                  <div className="h-12" />
                )}

                {/* Click to explore tooltip */}
                <div className="mt-3 flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-cyan-nexora"><path d="M15 3h6v6" /><path d="M10 14 21 3" /><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /></svg>
                  <span className="font-barlow text-[11px] tracking-wider uppercase text-cyan-nexora">Click to explore</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* DevOps Modal */}
      <DevOpsModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />

      {/* Idea Zone Modal */}
      <IdeaZoneModal
        isOpen={isIdeaModalOpen}
        onClose={() => setIsIdeaModalOpen(false)}
      />

      {/* Learning Zone Modal */}
      <LearningZoneModal
        isOpen={isLearningModalOpen}
        onClose={() => setIsLearningModalOpen(false)}
      />

      {/* Experience Zone Modal */}
      <ExperienceZoneModal
        isOpen={isExperienceModalOpen}
        onClose={() => setIsExperienceModalOpen(false)}
      />
    </section>
  );
};

export default ZonesSection;
