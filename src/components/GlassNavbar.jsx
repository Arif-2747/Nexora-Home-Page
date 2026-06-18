import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Target, Compass } from 'lucide-react';

/**
 * GlassNavbar Component
 *
 * Oval/pill-shaped glassmorphism navbar fixed at the top.
 * Fades in as the user begins scrolling.
 * Employs a "tubelight" lamp tab-indicator effect with Framer Motion.
 *
 * Props:
 *   visible — boolean, controls fade-in
 */
const GlassNavbar = ({ visible }) => {
  const [activeTab, setActiveTab] = useState(null);

  const NAV_ITEMS = [
    { id: 'objective', label: 'Objective', icon: Target },
    { id: 'zones', label: 'Zones', icon: Compass },
  ];

  // Sync active tab with scroll position using IntersectionObserver
  useEffect(() => {
    const handleScroll = () => {
      // Clear active tab when near top of the page
      if (window.scrollY < 200) {
        setActiveTab(null);
      }
    };

    const sections = ['objective', 'zones'];
    const observerOptions = {
      root: null,
      rootMargin: '-30% 0px -50% 0px', // trigger when section is in active center view
      threshold: 0.1,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveTab(entry.target.id);
        }
      });
    }, observerOptions);

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <nav
      id="glass-navbar"
      className={`fixed top-5 left-1/2 -translate-x-1/2 z-[200]
                  flex items-center justify-between gap-8
                  px-8 py-2.5 rounded-full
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
      <div className="flex items-center gap-1.5 relative">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;

          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={() => setActiveTab(item.id)}
              className={`relative cursor-pointer font-barlow text-[13px] font-semibold tracking-[2px] uppercase 
                         px-4 py-1.5 rounded-full transition-colors duration-300 ease-out flex items-center gap-2 select-none
                         ${isActive 
                           ? 'text-cyan-nexora' 
                           : 'text-text-mid hover:text-text-dark'}`}
            >
              <Icon size={14} className={`transition-colors duration-300 ${isActive ? 'text-cyan-nexora' : 'text-text-light'}`} />
              <span className="hidden sm:inline">{item.label}</span>
              
              {isActive && (
                <motion.div
                  layoutId="active-lamp"
                  className="absolute inset-0 w-full bg-cyan-nexora/[0.06] rounded-full -z-10"
                  initial={false}
                  transition={{
                    type: "spring",
                    stiffness: 380,
                    damping: 30,
                  }}
                >
                  {/* Tubelight neon glow effect on the active item top edge */}
                  <div className="absolute -top-[1.5px] left-1/2 -translate-x-1/2 w-8 h-[2.5px] bg-cyan-nexora rounded-t-full">
                    {/* Halos of glow */}
                    <div className="absolute w-12 h-6 bg-cyan-nexora/30 rounded-full blur-md -top-2 -left-2 pointer-events-none" />
                    <div className="absolute w-8 h-4 bg-cyan-nexora/20 rounded-full blur-sm -top-1 pointer-events-none" />
                    <div className="absolute w-4 h-2 bg-cyan-nexora/20 rounded-full blur-[2px] top-0 left-2 pointer-events-none" />
                  </div>
                </motion.div>
              )}
            </a>
          );
        })}
      </div>
    </nav>
  );
};

export default GlassNavbar;
