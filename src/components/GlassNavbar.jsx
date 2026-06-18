/**
 * GlassNavbar Component
 *
 * Oval/pill-shaped glassmorphism navbar fixed at the top.
 * Fades in as the user begins scrolling.
 *
 * Props:
 *   visible — boolean, controls fade-in
 */
const GlassNavbar = ({ visible }) => {
  return (
    <nav
      id="glass-navbar"
      className={`fixed top-5 left-1/2 -translate-x-1/2 z-[200]
                  flex items-center justify-between gap-8
                  px-8 py-3 rounded-full
                  bg-white/[0.12] backdrop-blur-xl
                  border border-white/[0.2]
                  shadow-[0_8px_32px_rgba(0,0,0,0.08)]
                  transition-all duration-700 ease-out
                  ${visible
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 -translate-y-4 pointer-events-none'
                  }`}
    >
      {/* Logo */}
      <div className="font-rajdhani text-[20px] font-bold tracking-[3px] text-text-dark whitespace-nowrap">
        NE<span className="text-cyan-nexora">X</span>ORA
      </div>

      {/* Nav Links */}
      <div className="flex items-center gap-6">
        <a href="#objective" className="font-barlow text-[13px] font-semibold tracking-[2px] uppercase text-text-mid hover:text-cyan-nexora transition-colors duration-300">
          Objective
        </a>
        <a href="#zones" className="font-barlow text-[13px] font-semibold tracking-[2px] uppercase text-text-mid hover:text-cyan-nexora transition-colors duration-300">
          Zones
        </a>
      </div>
    </nav>
  );
};

export default GlassNavbar;
