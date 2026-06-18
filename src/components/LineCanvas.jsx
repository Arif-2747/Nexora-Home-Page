import { useEffect, useRef, useCallback } from 'react';

/**
 * LineCanvas Component
 *
 * Renders a full-screen <canvas> that draws 10 kinked bracket lines
 * (5 from left, 5 from right) forming inward-pointing brackets.
 *
 * Line shape (left side):
 *   Top arm:    ────────\
 *   Upper:      ──────────────
 *   Middle:     ────────
 *   Lower:      ──────────────
 *   Bottom arm:  ────────/
 *
 * Each arm starts horizontal from the edge, then kinks diagonally toward center.
 *
 * Props:
 *   onAnimationComplete — callback fired once when the travel animation finishes
 */
const LineCanvas = ({ onAnimationComplete }) => {
  const canvasRef = useRef(null);
  const phaseRef = useRef('travel');
  const startTimeRef = useRef(null);
  const completeFiredRef = useRef(false);
  const idleStartRef = useRef(null);

  const TRAVEL_DURATION = 2000;
  const START_DELAY = 400;

  /**
   * Compute the 10 bracket-line definitions based on current canvas size.
   * Each line: { pts: [A, B, C?], fromRight: bool }
   *   - 2-point lines are straight horizontal
   *   - 3-point lines are horizontal → diagonal (kinked arms)
   */
  const getLines = useCallback((W, H) => {
    const cy = H / 2;

    // X positions
    const elbowX_L = W * 0.24;     // where horizontal meets diagonal (left)
    const elbowX_R = W * 0.76;     // mirror for right
    const innerTipX_L = W * 0.34;  // where diagonal ends (left)
    const innerTipX_R = W * 0.66;  // mirror for right

    // Y positions — outer (where arms start) and inner (where arms end)
    const outerTopY = cy - H * 0.38;
    const innerTopY = cy - H * 0.14;
    const midY = cy;
    const innerBotY = cy + H * 0.14;
    const outerBotY = cy + H * 0.38;

    // Horizontal line end x (inner horizontals are slightly longer)
    const horizEndX_L = W * 0.30;
    const horizEndX_R = W * 0.70;
    const midEndX_L = W * 0.25;
    const midEndX_R = W * 0.75;

    return [
      // ── LEFT GROUP (5 lines) ──
      // Top arm: horizontal from left edge → diagonal down-right
      {
        pts: [
          { x: 0, y: outerTopY },
          { x: elbowX_L, y: outerTopY },
          { x: innerTipX_L, y: innerTopY },
        ],
        fromRight: false,
      },
      // Upper horizontal
      {
        pts: [
          { x: 0, y: innerTopY },
          { x: horizEndX_L, y: innerTopY },
        ],
        fromRight: false,
      },
      // Middle horizontal (shorter)
      {
        pts: [
          { x: 0, y: midY },
          { x: midEndX_L, y: midY },
        ],
        fromRight: false,
      },
      // Lower horizontal
      {
        pts: [
          { x: 0, y: innerBotY },
          { x: horizEndX_L, y: innerBotY },
        ],
        fromRight: false,
      },
      // Bottom arm: horizontal from left edge → diagonal up-right
      {
        pts: [
          { x: 0, y: outerBotY },
          { x: elbowX_L, y: outerBotY },
          { x: innerTipX_L, y: innerBotY },
        ],
        fromRight: false,
      },

      // ── RIGHT GROUP (5 lines, mirrored) ──
      // Top arm: horizontal from right edge → diagonal down-left
      {
        pts: [
          { x: W, y: outerTopY },
          { x: elbowX_R, y: outerTopY },
          { x: innerTipX_R, y: innerTopY },
        ],
        fromRight: true,
      },
      // Upper horizontal
      {
        pts: [
          { x: W, y: innerTopY },
          { x: horizEndX_R, y: innerTopY },
        ],
        fromRight: true,
      },
      // Middle horizontal (shorter)
      {
        pts: [
          { x: W, y: midY },
          { x: midEndX_R, y: midY },
        ],
        fromRight: true,
      },
      // Lower horizontal
      {
        pts: [
          { x: W, y: innerBotY },
          { x: horizEndX_R, y: innerBotY },
        ],
        fromRight: true,
      },
      // Bottom arm: horizontal from right edge → diagonal up-left
      {
        pts: [
          { x: W, y: outerBotY },
          { x: elbowX_R, y: outerBotY },
          { x: innerTipX_R, y: innerBotY },
        ],
        fromRight: true,
      },
    ];
  }, []);

  /**
   * Walk a polyline up to `progress` ∈ [0, 1],
   * returning clipped draw points and the current tip.
   * Supports both 2-point and 3-point polylines.
   */
  const clipPolyline = useCallback((pts, progress) => {
    if (pts.length === 2) {
      const t = progress;
      const tip = {
        x: pts[0].x + (pts[1].x - pts[0].x) * t,
        y: pts[0].y + (pts[1].y - pts[0].y) * t,
      };
      return { drawPts: [pts[0], tip], tip };
    }

    // 3-point polyline
    const seg0 = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
    const seg1 = Math.hypot(pts[2].x - pts[1].x, pts[2].y - pts[1].y);
    const total = seg0 + seg1;
    const dist = total * progress;

    if (dist <= seg0) {
      const t = seg0 > 0 ? dist / seg0 : 0;
      const tip = {
        x: pts[0].x + (pts[1].x - pts[0].x) * t,
        y: pts[0].y + (pts[1].y - pts[0].y) * t,
      };
      return { drawPts: [pts[0], tip], tip };
    } else {
      const rem = dist - seg0;
      const t = seg1 > 0 ? rem / seg1 : 1;
      const tip = {
        x: pts[1].x + (pts[2].x - pts[1].x) * t,
        y: pts[1].y + (pts[2].y - pts[1].y) * t,
      };
      return { drawPts: [pts[0], pts[1], tip], tip };
    }
  }, []);

  /**
   * Stroke a path with given style parameters.
   */
  const strokePath = useCallback((ctx, drawPts, style) => {
    ctx.save();
    ctx.strokeStyle = style.stroke;
    ctx.lineWidth = style.lineWidth;
    ctx.globalAlpha = style.alpha;
    ctx.shadowColor = '#00d4d8';
    ctx.shadowBlur = style.blur;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(drawPts[0].x, drawPts[0].y);
    for (let i = 1; i < drawPts.length; i++) {
      ctx.lineTo(drawPts[i].x, drawPts[i].y);
    }
    ctx.stroke();
    ctx.restore();
  }, []);

  /**
   * Build a gradient from tail (edge) to tip (center).
   * Bright at the edges, fading toward the center.
   */
  const buildGradient = useCallback((ctx, tail, tip, fromRight) => {
    const grad = ctx.createLinearGradient(tail.x, tail.y, tip.x, tip.y);
    // Both left and right lines: bright at tail (screen edge), fading at tip (center)
    grad.addColorStop(0, 'rgba(0,212,216,0.95)');
    grad.addColorStop(0.3, 'rgba(0,212,216,0.7)');
    grad.addColorStop(0.6, 'rgba(0,212,216,0.35)');
    grad.addColorStop(1, 'rgba(0,212,216,0.05)');
    return grad;
  }, []);

  /**
   * Draw a single line at the given progress (used during initial travel).
   */
  const drawLine = useCallback(
    (ctx, ln, progress) => {
      if (progress <= 0) return;

      const { pts, fromRight } = ln;
      const { drawPts, tip } = clipPolyline(pts, progress);
      const tail = drawPts[0];
      const grad = buildGradient(ctx, tail, tip, fromRight);

      strokePath(ctx, drawPts, { stroke: grad, lineWidth: 6, alpha: 0.06, blur: 0 });
      strokePath(ctx, drawPts, { stroke: grad, lineWidth: 2.5, alpha: 0.18, blur: 6 });
      strokePath(ctx, drawPts, { stroke: grad, lineWidth: 1.2, alpha: 0.9, blur: 12 });
    },
    [clipPolyline, strokePath, buildGradient]
  );

  /**
   * Draw a full line with continuous flowing glow pulse (idle mode).
   */
  const drawLineWithGlow = useCallback(
    (ctx, ln, time, pulseOpacity) => {
      const { pts, fromRight } = ln;
      const allPts = [...pts];
      const tail = allPts[0];
      const tip = allPts[allPts.length - 1];
      const grad = buildGradient(ctx, tail, tip, fromRight);

      // Base line (same as travel phase at full progress — no flicker)
      strokePath(ctx, allPts, { stroke: grad, lineWidth: 6, alpha: 0.06, blur: 0 });
      strokePath(ctx, allPts, { stroke: grad, lineWidth: 2.5, alpha: 0.18, blur: 6 });
      strokePath(ctx, allPts, { stroke: grad, lineWidth: 1.2, alpha: 0.9, blur: 12 });

      // Flowing pulse overlay — fades in gradually via pulseOpacity
      if (pulseOpacity <= 0) return;

      const CYCLE_MS = 2800;
      const pulsePos = (time % CYCLE_MS) / CYCLE_MS;
      const pulseWidth = 0.16;

      const pStart = Math.max(0, pulsePos - pulseWidth);
      const pEnd = Math.min(1, pulsePos + pulseWidth);

      // Gradient axis: 0 = edge (tail), 1 = center (tip) for BOTH sides.
      const pulseGrad = ctx.createLinearGradient(tail.x, tail.y, tip.x, tip.y);
      pulseGrad.addColorStop(0, 'rgba(0,212,216,0)');
      if (pStart > 0.01) pulseGrad.addColorStop(pStart, 'rgba(0,212,216,0)');
      pulseGrad.addColorStop(Math.min(1, pulsePos), 'rgba(0,212,216,0.85)');
      if (pEnd < 0.99) pulseGrad.addColorStop(pEnd, 'rgba(0,212,216,0)');
      pulseGrad.addColorStop(1, 'rgba(0,212,216,0)');

      strokePath(ctx, allPts, { stroke: pulseGrad, lineWidth: 2.5, alpha: 0.55 * pulseOpacity, blur: 20 });
    },
    [strokePath, buildGradient]
  );

  const easeInOutCubic = (t) =>
    t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    let animId;

    const PULSE_FADE_IN = 800; // ms to fade the pulse overlay in

    const idleFrame = (ts) => {
      if (!idleStartRef.current) idleStartRef.current = ts;
      // Smoothly ramp pulse opacity from 0 → 1 over PULSE_FADE_IN ms
      const idleElapsed = ts - idleStartRef.current;
      const pulseOpacity = Math.min(1, idleElapsed / PULSE_FADE_IN);

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const lines = getLines(canvas.width, canvas.height);
      lines.forEach((ln) => drawLineWithGlow(ctx, ln, ts, pulseOpacity));
      animId = requestAnimationFrame(idleFrame);
    };

    const frame = (ts) => {
      if (!startTimeRef.current) startTimeRef.current = ts;
      const elapsed = ts - startTimeRef.current - START_DELAY;
      const rawP = Math.max(0, Math.min(1, elapsed / TRAVEL_DURATION));
      const p = easeInOutCubic(rawP);

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const lines = getLines(canvas.width, canvas.height);
      lines.forEach((ln) => drawLine(ctx, ln, p));

      if (rawP < 1) {
        animId = requestAnimationFrame(frame);
      } else {
        if (phaseRef.current === 'travel') {
          phaseRef.current = 'idle';
          if (!completeFiredRef.current) {
            completeFiredRef.current = true;
            onAnimationComplete?.();
          }
        }
        animId = requestAnimationFrame(idleFrame);
      }
    };

    animId = requestAnimationFrame(frame);

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animId);
    };
  }, [getLines, drawLine, drawLineWithGlow, onAnimationComplete]);

  return (
    <canvas
      ref={canvasRef}
      id="line-canvas"
      className="absolute inset-0 w-full h-full pointer-events-none"
    />
  );
};

export default LineCanvas;
