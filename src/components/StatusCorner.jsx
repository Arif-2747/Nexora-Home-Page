/**
 * StatusCorner Component
 *
 * Bottom-right "LIVE STATUS" indicator with a pulsing cyan dot.
 * Uses a delayed fade-in animation.
 */
const StatusCorner = () => {
  return (
    <div
      id="status-corner"
      className="absolute bottom-10 right-10 font-mono text-[10px] tracking-[2px] text-right
                 opacity-0 animate-fade-in"
    >
      <span className="text-[9px] text-text-light mb-1.5 block">
        LIVE STATUS
      </span>
      <span className="text-[11px] text-text-mid">
        <span
          className="inline-block w-[7px] h-[7px] rounded-full bg-cyan-nexora
                     shadow-[0_0_8px_#00d4d8] align-middle mr-1.5"
          style={{ animation: 'pulseDot 2s ease-in-out infinite' }}
        />
        SYSTEMS_ACTIVE
      </span>
    </div>
  );
};

export default StatusCorner;
