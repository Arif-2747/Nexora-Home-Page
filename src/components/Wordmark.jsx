/**
 * Wordmark Component
 *
 * The large "NEXORA" wordmark with a glowing animated "X" letter.
 * Includes the sub-tags ("CORE . V4.0" / "NEURAL . ENGINE").
 *
 * Props:
 *   visible   — boolean, controls the fade-in / scale-in entrance
 *   tagsVisible — boolean, controls the sub-tag fade-in
 */
import mainImage from '../assets/main2.png';

const LETTERS = [
  { char: 'N', isX: false },
  { char: 'E', isX: false },
  { char: 'X', isX: true },
  { char: 'O', isX: false },
  { char: 'R', isX: false },
  { char: 'A', isX: false },
];

const Wordmark = ({ visible, tagsVisible, imageVisible }) => {
  return (
    <div className="relative z-10 text-center flex flex-col items-center">
      {/* Main Image Logo */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[60%] w-full flex justify-center pointer-events-none -z-10 opacity-60">
        <img
          src={mainImage}
          alt="Main Logo"
          className={`w-[200px] md:w-[320px] lg:w-[400px] object-contain transition-all duration-[1600ms] ease-out
            ${imageVisible
              ? 'opacity-100 translate-y-0 scale-100'
              : 'opacity-0 translate-y-6 scale-[0.88]'
            }`}
          style={{
            transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        />
      </div>
      {/* NEXORA Letters */}
      <div
        id="wordmark"
        className={`flex items-center leading-none transition-all duration-[1200ms] ease-out
          ${visible
            ? 'opacity-100 translate-y-0 scale-100'
            : 'opacity-0 translate-y-4 scale-[0.92]'
          }`}
        style={{
          transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        {LETTERS.map(({ char, isX }, i) => (
          <span
            key={i}
            className={`font-rajdhani text-[clamp(80px,11vw,138px)] font-bold tracking-[-1px]
              ${isX ? 'text-cyan-nexora animate-x-pulse' : 'text-text-dark'}`}
          >
            {char}
          </span>
        ))}
      </div>

      {/* Sub Tags */}
      <div
        id="sub-tags"
        className={`flex justify-center w-full mt-3 transition-opacity duration-[800ms] ease-in-out
          ${tagsVisible ? 'opacity-100' : 'opacity-0'}`}
      >
        <span className="font-mono text-[14px] tracking-[3px] text-text-dark">
          MAHE DUBAI CENTER FOR INTELLIGENT SYSTEMS
        </span>
      </div>
    </div>
  );
};

export default Wordmark;
