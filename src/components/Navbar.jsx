/**
 * Navbar Component
 * Fixed top navigation bar with the NEXORA logo.
 * Animates in with a fade-in-down after the hero animation completes.
 */
const Navbar = () => {
  return (
    <nav
      id="nexora-nav"
      className="fixed top-0 left-0 right-0 z-[100] flex items-center justify-between px-10 h-16
                 bg-bg/[0.93] backdrop-blur-[12px] border-b border-cyan-nexora/[0.12]
                 opacity-0 animate-fade-in-down"
    >
      <div className="font-rajdhani text-[22px] font-bold tracking-[3px] text-text-dark">
        NEX<span className="text-cyan-nexora">O</span>RA
      </div>
    </nav>
  );
};

export default Navbar;
