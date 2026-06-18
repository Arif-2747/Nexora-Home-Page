/**
 * AboutSection Component
 *
 * Summary section about Nexora with a light color theme
 * matching the hero section.
 *
 * Props:
 *   inline — if true, renders a compact version for the zoom-in overlay
 */
const AboutSection = ({ inline = false }) => {
  if (inline) {
    // Compact centered version that emerges from the X during zoom
    return (
      <div className="text-center px-8 max-w-3xl pointer-events-none select-none">
        {/* Section Tag */}
        <div className="inline-block mb-6">
          <span className="font-mono text-[20px] tracking-[4px] uppercase text-cyan-nexora border border-cyan-nexora/30 rounded-full px-6 py-2.5">
            What is Nexora?
          </span>
        </div>

        <h2 className="font-rajdhani text-[clamp(28px,5vw,56px)] font-bold leading-[1.1] mb-6 text-text-dark">
          Manipal Dubai Campus' very own{' '}
          <span className="text-cyan-nexora">AI Lab.</span>
          <br />
          Where minds and machines connect
        </h2>

        <p className="font-barlow text-[clamp(15px,1.8vw,20px)] font-light leading-relaxed text-text-mid max-w-2xl mx-auto">

        </p>
      </div>
    );
  }

  // Full about section
  return (
    <section
      id="about"
      className="relative min-h-screen bg-bg flex items-center justify-center px-6 py-24 overflow-hidden"
    >
      {/* Background accents */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full bg-cyan-nexora/[0.08] blur-[120px]" />
        <div className="absolute bottom-20 right-10 w-[500px] h-[500px] rounded-full bg-cyan-nexora/[0.05] blur-[100px]" />
      </div>

      {/* Subtle grid */}
      <div className="bg-grid absolute inset-0 opacity-50" />

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        {/* Section Tag */}
        <div className="inline-block mb-8">
          <span className="font-mono text-[20px] tracking-[4px] uppercase text-cyan-nexora border border-cyan-nexora/30 rounded-full px-6 py-2.5">
            What is Nexora?
          </span>
        </div>

        {/* Main Heading */}
        <h2 className="font-rajdhani text-[clamp(36px,6vw,72px)] font-bold leading-[1.1] mb-8 text-text-dark">
          Manipal Dubai Campus' very own{' '}
          <span className="text-cyan-nexora">AI Lab.</span>
          <br />
          Powered by projects done by students.
        </h2>

        {/* Description */}
        <p className="font-barlow text-[clamp(16px,2.2vw,22px)] font-light leading-relaxed text-text-mid max-w-3xl mx-auto mb-12">
          Nexora is an AI lab where students can build and showcase their projects and get recognition for their work,
          using the AI tools and technologies available here.
          Here, we provide an environment to explore and experiment with AI technologies.
        </p>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
          {[
            {
              icon: '⚡',
              title: 'Neural Analysis',
              desc: 'AI deconstructs your resume to extract skills, patterns, and hidden potential.',
            },
            {
              icon: '🗺️',
              title: 'Roadmap Engine',
              desc: 'Generates a personalized career path with milestones, timelines, and learning resources.',
            },
            {
              icon: '📊',
              title: 'Live Tracking',
              desc: 'Real-time progress dashboards keep you aligned with your goals and ahead of the curve.',
            },
          ].map((card, i) => (
            <div
              key={i}
              className="group bg-white/60 border border-cyan-nexora/10 rounded-2xl p-8
                         hover:bg-white/80 hover:border-cyan-nexora/30
                         hover:shadow-[0_8px_40px_rgba(0,212,216,0.12)]
                         transition-all duration-500 ease-out backdrop-blur-sm"
            >
              <div className="text-4xl mb-5">{card.icon}</div>
              <h3 className="font-rajdhani text-xl font-bold tracking-wide mb-3 text-text-dark group-hover:text-cyan-nexora transition-colors duration-300">
                {card.title}
              </h3>
              <p className="font-barlow text-sm font-light leading-relaxed text-text-mid">
                {card.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
