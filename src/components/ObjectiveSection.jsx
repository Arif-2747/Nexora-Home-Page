/**
 * ObjectiveSection Component
 *
 * Split layout: heading on the left, goal bullets on the right,
 * inside a single large card container.
 */
import { useEffect, useRef } from 'react';

const GOALS = [
  {
    label: 'Inclusive Learning',
    text: 'Give every student, regardless of major, a place to learn AI and explore how it applies to their field.',
  },
  {
    label: 'Interdisciplinary Innovation',
    text: 'Help students build real cross-disciplinary projects that sharpen technical skills and make them more hireable.',
  },
  {
    label: 'Research Ecosystem',
    text: 'Give faculty and students the tools to do serious applied research, positioning MAHE Dubai as a credible hub for industry-linked AI work.',
  },
];

const ObjectiveSection = () => {
  const boxRef = useRef(null);
  const itemRefs = useRef([]);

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

    [boxRef.current, ...itemRefs.current]
      .filter(Boolean)
      .forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="objective"
      className="relative bg-bg flex items-center justify-center px-6 py-24 overflow-hidden"
    >
      {/* Background accents */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="bg-grid absolute inset-0 opacity-40" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] rounded-full bg-cyan-nexora/[0.04] blur-[120px]" />
      </div>

      {/* Big box */}
      <div
        ref={boxRef}
        className="reveal-item relative z-10 w-full max-w-5xl bg-white/50 backdrop-blur-md border border-gray-200/50 rounded-3xl px-10 py-12 md:px-14 md:py-14 shadow-xl shadow-black/[0.03]"
      >
        <div className="flex flex-col md:flex-row gap-10 md:gap-16">
          {/* Left — Heading */}
          <div className="md:w-2/5 flex flex-col justify-center md:border-r md:border-gray-200/60 md:pr-12">
            <h2 className="font-rajdhani text-[clamp(40px,6vw,68px)] font-bold leading-[1.05] text-text-dark mb-3">
              Objective
            </h2>
            <p className="font-barlow text-[clamp(15px,1.8vw,20px)] font-light text-text-mid leading-relaxed">
              The center has three goals:
            </p>
          </div>

          {/* Right — Bullet points */}
          <div className="md:w-3/5 flex flex-col justify-center space-y-6">
            {GOALS.map((goal, i) => (
              <div
                key={i}
                ref={(el) => (itemRefs.current[i] = el)}
                className="reveal-item flex items-start gap-4 group"
                style={{ transitionDelay: `${200 + i * 120}ms` }}
              >
                {/* Glowing bullet */}
                <span className="mt-[13px] flex-shrink-0 w-2.5 h-2.5 rounded-full bg-cyan-nexora shadow-[0_0_10px_rgba(0,212,216,0.5)] group-hover:shadow-[0_0_18px_rgba(0,212,216,0.7)] transition-shadow duration-300" />

                <div>
                  <h3 className="font-rajdhani text-[clamp(18px,2.2vw,24px)] font-bold text-text-dark mb-0.5 group-hover:text-cyan-nexora transition-colors duration-300">
                    {goal.label}
                  </h3>
                  <p className="font-barlow text-[clamp(14px,1.5vw,17px)] font-light leading-relaxed text-text-mid">
                    {goal.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ObjectiveSection;
