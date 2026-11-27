import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, FileCode2, Github } from 'lucide-react';
import { type ProjectItem } from '../data/projects';

export type CarouselPreset = 'rotunda' | 'gallery' | 'drum';
export type CarouselAutoplay = 'drift' | 'off';

interface PresetConfig {
  curvature: number;
  cylinderRadius: number;
  tiltDeg: number;
  baseDepth: number;
}

const PRESETS: Record<CarouselPreset, PresetConfig> = {
  rotunda: {
    curvature: 0.85,
    cylinderRadius: 720,
    tiltDeg: -1.5,
    baseDepth: 230,
  },
  gallery: {
    curvature: 0.55,
    cylinderRadius: 820,
    tiltDeg: 0,
    baseDepth: 150,
  },
  drum: {
    curvature: 1,
    cylinderRadius: 620,
    tiltDeg: -3,
    baseDepth: 260,
  },
};

export interface ConcaveCarouselProps {
  items: ProjectItem[];
  preset?: CarouselPreset;
  autoplay?: CarouselAutoplay;
  driftSpeed?: number; // panels per second
  /** Panel corner radius in px */
  radius?: number;
  /** Panel width / height aspect ratio (used as minimum visual frame guidance) */
  aspect?: number;
  /** Edge dimming factor (0 = none, 0.35 = elegant fade toward edges) */
  dim?: number;
  /** Show name & subtitle caption strictly for the centered project */
  captions?: boolean;
  onSelect: (project: ProjectItem) => void;
  onOpenSpec?: (project: ProjectItem) => void;
}

function wrapAngleDeg(deg: number): number {
  let a = ((deg + 180) % 360 + 360) % 360 - 180;
  if (a === -180) a = 180;
  return a;
}

/**
 * 3D Concave Rotunda Carousel displaying complete portfolio project cards
 * with Drift autoplay, edge dimming, centered captions, wheel rotation,
 * pointer drag inertia, and click-to-open Case Study.
 */
export const ConcaveCarousel: React.FC<ConcaveCarouselProps> = ({
  items,
  preset = 'rotunda',
  autoplay = 'drift',
  driftSpeed = 0.2,
  radius = 14,
  dim = 0.35,
  captions = true,
  onSelect,
  onOpenSpec,
}) => {
  const config = PRESETS[preset];
  const stageRef = useRef<HTMLDivElement>(null);
  const rigRef = useRef<HTMLDivElement>(null);
  const slotRefs = useRef<(HTMLDivElement | null)[]>([]);

  const isDriftPlaying = autoplay === 'drift';
  const [activeIndex, setActiveIndex] = useState(0);
  const [isDraggingUI, setIsDraggingUI] = useState(false);

  const count = items.length;
  const angleStep = count >= 6 ? 360 / count : 42;

  // Physics & mouse-tracking refs (updated at 60/120fps without React re-renders)
  const rotationRef = useRef<number>(0);
  const velocityRef = useRef<number>(0);

  // Mouse movement steering & 3D parallax state
  const mouseNormXRef = useRef<number>(0);
  const mouseNormYRef = useRef<number>(0);
  const smoothMouseXRef = useRef<number>(0);
  const smoothMouseYRef = useRef<number>(0);
  const isPointerInsideRef = useRef<boolean>(false);

  const isDraggingRef = useRef<boolean>(false);
  const isCardHoveredRef = useRef<boolean>(false);
  const lastPointerXRef = useRef<number>(0);
  const lastPointerTimeRef = useRef<number>(0);
  const dragDistanceRef = useRef<number>(0);
  const activeIdxRef = useRef<number>(0);

  const apply3DLayout = useCallback(() => {
    if (count === 0) return;
    const width = stageRef.current?.clientWidth || 1200;
    const isCompact = width < 768;
    const cylRadius = isCompact ? config.cylinderRadius * 0.62 : config.cylinderRadius;
    const baseDepth = isCompact ? config.baseDepth * 0.72 : config.baseDepth;

    const cursorPanDeg = smoothMouseXRef.current * (count >= 6 ? 18 : 11);
    const effectiveRotation = rotationRef.current + cursorPanDeg;

    if (rigRef.current) {
      const tiltX = config.tiltDeg - smoothMouseYRef.current * 3.5;
      const tiltY = smoothMouseXRef.current * 4;
      rigRef.current.style.transform = `rotateX(${tiltX.toFixed(2)}deg) rotateY(${tiltY.toFixed(2)}deg)`;
    }

    let closestIdx = 0;
    let minAbsAngle = Infinity;

    for (let i = 0; i < count; i += 1) {
      const el = slotRefs.current[i];
      if (!el) continue;

      const rawAngle = i * angleStep - effectiveRotation;
      const thetaDeg = count >= 6 ? wrapAngleDeg(rawAngle) : rawAngle;
      const absTheta = Math.abs(thetaDeg);

      if (absTheta < minAbsAngle) {
        minAbsAngle = absTheta;
        closestIdx = i;
      }

      const thetaRad = (thetaDeg * Math.PI) / 180;
      const x = cylRadius * Math.sin(thetaRad);
      const z = -baseDepth + cylRadius * (1 - Math.cos(thetaRad)) * config.curvature;
      const rotY = -thetaDeg * config.curvature;
      const yArc = (1 - Math.cos(thetaRad)) * (isCompact ? 8 : 14);

      const maxVisible = count >= 6 ? 98 : 115;
      const visible = absTheta <= maxVisible;

      const edgeT = Math.min(1, absTheta / 85);
      const dimOpacity = 1 - dim * 1.45 * Math.pow(edgeT, 1.15);
      const outerClipFade =
        absTheta <= 68 ? 1 : Math.max(0, 1 - (absTheta - 68) / (maxVisible - 68));
      const finalOpacity = Math.max(0, Math.min(1, dimOpacity * outerClipFade));
      const brightness = Math.max(1 - dim * 1.35, 1 - edgeT * dim * 1.35);

      el.style.transform = `translate3d(${x.toFixed(2)}px, ${yArc.toFixed(2)}px, ${z.toFixed(2)}px) rotateY(${rotY.toFixed(2)}deg)`;
      el.style.opacity = visible ? finalOpacity.toFixed(3) : '0';
      el.style.filter = `brightness(${brightness.toFixed(3)})`;
      el.style.pointerEvents = visible && finalOpacity > 0.18 ? 'auto' : 'none';
      el.style.zIndex = String(Math.round(500 - absTheta));
    }

    if (closestIdx !== activeIdxRef.current) {
      activeIdxRef.current = closestIdx;
      setActiveIndex(closestIdx);
    }
  }, [angleStep, config.baseDepth, config.curvature, config.cylinderRadius, config.tiltDeg, count, dim]);

  useEffect(() => {
    rotationRef.current = 0;
    velocityRef.current = 0;
    activeIdxRef.current = 0;
    setActiveIndex(0);
    apply3DLayout();
  }, [items, apply3DLayout]);

  useEffect(() => {
    let rafId = 0;
    let lastTs = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;

      const targetMX = isPointerInsideRef.current ? mouseNormXRef.current : 0;
      const targetMY = isPointerInsideRef.current ? mouseNormYRef.current : 0;
      const damp = Math.min(1, dt * 7.5);
      smoothMouseXRef.current += (targetMX - smoothMouseXRef.current) * damp;
      smoothMouseYRef.current += (targetMY - smoothMouseYRef.current) * damp;

      if (!isDraggingRef.current) {
        if (Math.abs(velocityRef.current) > 0.5) {
          rotationRef.current += velocityRef.current * dt;
          velocityRef.current *= Math.pow(0.92, dt * 60);
        } else {
          const deadzone = 0.25;
          const mx = isPointerInsideRef.current ? smoothMouseXRef.current : 0;
          const steerFactor =
            Math.abs(mx) > deadzone
              ? Math.sign(mx) * ((Math.abs(mx) - deadzone) / (1 - deadzone))
              : 0;

          if (Math.abs(steerFactor) > 0.01 && !isCardHoveredRef.current) {
            rotationRef.current += steerFactor * angleStep * 0.9 * dt;
          } else if (isDriftPlaying && !isCardHoveredRef.current) {
            const degPerSec = driftSpeed * angleStep;
            if (count >= 6) {
              rotationRef.current += degPerSec * dt;
            } else if (count > 1) {
              const maxSpan = (count - 1) * angleStep;
              const osc = (Math.sin(now * 0.00045) * 0.5 + 0.5) * maxSpan;
              rotationRef.current += (osc - rotationRef.current) * Math.min(1, dt * 3);
            }
          }
        }

        if (count < 6 && count > 0) {
          const maxSpan = (count - 1) * angleStep;
          rotationRef.current = Math.max(-14, Math.min(maxSpan + 14, rotationRef.current));
        }
      }

      apply3DLayout();
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [angleStep, apply3DLayout, count, driftSpeed, isDriftPlaying]);

  useEffect(() => {
    const onResize = () => apply3DLayout();
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [apply3DLayout]);

  // Non-passive wheel listener: scrolling over the Rotunda rotates cards without scrolling the page
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      e.stopPropagation();
      const rawDelta = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      const delta = e.deltaMode === 1 ? rawDelta * 28 : e.deltaMode === 2 ? rawDelta * 120 : rawDelta;
      rotationRef.current += delta * 0.08;
      velocityRef.current = Math.max(-260, Math.min(260, velocityRef.current + delta * 1.35));
      if (count < 6 && count > 0) {
        const maxSpan = (count - 1) * angleStep;
        rotationRef.current = Math.max(-14, Math.min(maxSpan + 14, rotationRef.current));
      }
      apply3DLayout();
    };

    stage.addEventListener('wheel', onWheel, { passive: false });
    return () => stage.removeEventListener('wheel', onWheel);
  }, [angleStep, apply3DLayout, count]);

  const updatePointerNorm = (clientX: number, clientY: number) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0 || rect.height === 0) return;
    mouseNormXRef.current = Math.max(-1, Math.min(1, ((clientX - rect.left) / rect.width - 0.5) * 2));
    mouseNormYRef.current = Math.max(-1, Math.min(1, ((clientY - rect.top) / rect.height - 0.5) * 2));
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    if ((e.target as HTMLElement).closest('a, button')) return;
    isDraggingRef.current = true;
    setIsDraggingUI(true);
    velocityRef.current = 0;
    lastPointerXRef.current = e.clientX;
    lastPointerTimeRef.current = performance.now();
    dragDistanceRef.current = 0;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    isPointerInsideRef.current = true;
    updatePointerNorm(e.clientX, e.clientY);

    if (!isDraggingRef.current) return;
    const now = performance.now();
    const dx = e.clientX - lastPointerXRef.current;
    const dt = Math.max(0.004, (now - lastPointerTimeRef.current) / 1000);
    dragDistanceRef.current += Math.abs(dx);

    const degDelta = -dx * 0.24;
    rotationRef.current += degDelta;
    if (count < 6 && count > 0) {
      const maxSpan = (count - 1) * angleStep;
      rotationRef.current = Math.max(-18, Math.min(maxSpan + 18, rotationRef.current));
    }
    velocityRef.current = degDelta / dt;
    lastPointerXRef.current = e.clientX;
    lastPointerTimeRef.current = now;
    apply3DLayout();
  };

  const endDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    setIsDraggingUI(false);
    try {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    } catch {
      // ignore
    }
  };

  const activeProject = items[activeIndex] ?? items[0];

  return (
    <div className="relative w-full flex flex-col items-center select-none">
      {/* Rotunda 3D Viewport */}
      <div
        ref={stageRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onPointerEnter={(e) => {
          isPointerInsideRef.current = true;
          updatePointerNorm(e.clientX, e.clientY);
        }}
        onPointerLeave={() => {
          isPointerInsideRef.current = false;
          isCardHoveredRef.current = false;
        }}
        className={`relative w-full h-[460px] sm:h-[500px] md:h-[530px] overflow-hidden touch-pan-y flex items-center justify-center ${
          isDraggingUI ? 'cursor-grabbing' : 'cursor-grab'
        }`}
        style={{ perspective: '1400px' }}
      >
        {/* Ambient Rotunda Dome Glow & Floor Reflection */}
        <div className="absolute inset-x-0 top-8 mx-auto w-[720px] h-[340px] bg-gradient-to-r from-[#9333EA]/12 via-[#00D2FF]/10 to-[#B600A8]/12 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-[84%] max-w-5xl h-16 bg-gradient-to-t from-purple-500/15 via-cyan-500/5 to-transparent blur-2xl rounded-full pointer-events-none" />

        {/* Tilted 3D Rig */}
        <div
          ref={rigRef}
          className="relative w-full h-full flex items-center justify-center will-change-transform"
          style={{
            transformStyle: 'preserve-3d',
            transform: `rotateX(${config.tiltDeg}deg)`,
          }}
        >
          {items.map((project, index) => {
            const isCentered = index === activeIndex;
            return (
              <div
                key={`${project.slug}-${items.length}`}
                ref={(el) => {
                  slotRefs.current[index] = el;
                }}
                className="absolute w-[310px] sm:w-[440px] md:w-[510px] will-change-transform"
                style={{ transformStyle: 'preserve-3d' }}
              >
                {/* Complete Portfolio Project Card (matching main portfolio card structure) */}
                <motion.article
                  initial={{ opacity: 0, x: 52, y: 34, scale: 0.92 }}
                  animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
                  transition={{
                    duration: 0.58,
                    delay: index * 0.07,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  whileHover={{
                    y: -12,
                    z: 28,
                    scale: 1.025,
                    transition: { duration: 0.24, ease: 'easeOut' },
                  }}
                  onHoverStart={() => {
                    isCardHoveredRef.current = true;
                  }}
                  onHoverEnd={() => {
                    isCardHoveredRef.current = false;
                  }}
                  onClick={() => {
                    if (dragDistanceRef.current > 8) return;
                    onSelect(project);
                  }}
                  style={{ borderRadius: `${radius}px` }}
                  className={`group relative w-full border-2 bg-white dark:bg-[#0C0C0C] p-3.5 sm:p-5 flex flex-col gap-3 transition-colors duration-200 cursor-pointer ${
                    isCentered
                      ? 'border-slate-400 dark:border-[#D7E2EA] shadow-[0_24px_65px_rgba(0,0,0,0.78),0_0_32px_rgba(168,85,247,0.28)]'
                      : 'border-slate-300/60 dark:border-white/25 shadow-[0_14px_35px_rgba(0,0,0,0.55)] hover:border-purple-400/75'
                  }`}
                >
                  {/* Top Header Row: Number + Name + Subtitle + Tech Pills + Actions */}
                  <div className="flex flex-col gap-2 pb-2.5 border-b border-black/10 dark:border-white/15">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-baseline gap-2 min-w-0">
                        <span className="font-black text-2xl sm:text-3xl text-transparent bg-clip-text bg-gradient-to-r from-[#C084FC] via-[#A855F7] to-[#B600A8] leading-none shrink-0">
                          {project.number}
                        </span>
                        <h3 className="text-slate-900 dark:text-white uppercase font-black text-base sm:text-lg tracking-tight leading-none truncate">
                          {project.name}
                        </h3>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="rounded-full border border-black/15 dark:border-white/20 bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 text-slate-800 dark:text-white px-2.5 py-1 text-[10px] uppercase font-semibold tracking-wider inline-flex items-center gap-1"
                        >
                          <Github className="w-3 h-3" />
                          <span className="hidden sm:inline">GitHub</span>
                        </a>

                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="rounded-full bg-gradient-to-r from-[#9333EA] to-[#A855F7] text-white hover:opacity-90 px-2.5 py-1 text-[10px] uppercase font-bold tracking-wider inline-flex items-center gap-1"
                          >
                            <span>Live</span>
                            <ArrowUpRight className="w-3 h-3" />
                          </a>
                        )}

                        {onOpenSpec && (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onOpenSpec(project);
                            }}
                            className="rounded-full border border-purple-500/40 bg-purple-500/10 hover:bg-purple-500/20 text-purple-600 dark:text-purple-300 px-2.5 py-1 text-[10px] uppercase font-mono font-bold tracking-wider inline-flex items-center gap-1 cursor-pointer"
                          >
                            <FileCode2 className="w-3 h-3" />
                            <span>Spec</span>
                          </button>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500 dark:text-[#8E97A0] truncate">
                        {project.subtitle}
                      </span>
                      <span className="text-[9px] font-mono uppercase tracking-wider text-purple-600 dark:text-purple-300 shrink-0">
                        {project.gallery.length} Screens
                      </span>
                    </div>

                    {/* Tech Stack Pills */}
                    <div className="flex flex-wrap gap-1">
                      {project.techStack.slice(0, 5).map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-0.5 rounded text-[10px] font-mono bg-slate-100 dark:bg-[#141822] text-slate-700 dark:text-[#8E97A0] border border-slate-200 dark:border-white/10"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.techStack.length > 5 && (
                        <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-purple-500/10 text-purple-700 dark:text-purple-300 border border-purple-500/20">
                          +{project.techStack.length - 5}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Bottom 2-Column 16:9 Gallery (matching main portfolio card) */}
                  {(() => {
                    const fitFor = (url: string) => {
                      const entry = project.gallery.find((g) => g.url === url);
                      return entry?.orientation === 'portrait'
                        ? 'object-cover object-top'
                        : 'object-contain';
                    };
                    return (
                      <div className="grid grid-cols-12 gap-2.5 items-center">
                        <div className="col-span-4 flex flex-col gap-2.5">
                          <div className="aspect-video w-full overflow-hidden rounded-[10px] border border-black/15 dark:border-white/20 bg-slate-100 dark:bg-[#07090E] flex items-center justify-center">
                            <img
                              src={project.col1Img1}
                              alt={`${project.name} view 1`}
                              draggable={false}
                              className={`w-full h-full ${fitFor(project.col1Img1)} pointer-events-none`}
                            />
                          </div>
                          <div className="aspect-video w-full overflow-hidden rounded-[10px] border border-black/15 dark:border-white/20 bg-slate-100 dark:bg-[#07090E] flex items-center justify-center">
                            <img
                              src={project.col1Img2}
                              alt={`${project.name} view 2`}
                              draggable={false}
                              className={`w-full h-full ${fitFor(project.col1Img2)} pointer-events-none`}
                            />
                          </div>
                        </div>

                        <div className="col-span-8 aspect-video w-full overflow-hidden rounded-[12px] border border-black/15 dark:border-white/20 bg-slate-100 dark:bg-[#07090E] flex items-center justify-center">
                          <img
                            src={project.col2Img}
                            alt={`${project.name} main view`}
                            draggable={false}
                            className={`w-full h-full ${fitFor(project.col2Img)} pointer-events-none`}
                          />
                        </div>
                      </div>
                    );
                  })()}
                </motion.article>
              </div>
            );
          })}
        </div>
      </div>

      {/* Centered-Only Project Caption (`captions` prop) */}
      {captions && activeProject && (
        <div className="min-h-[76px] flex items-center justify-center px-4 mt-1 mb-2">
          <AnimatePresence mode="wait">
            <motion.button
              key={activeProject.slug}
              type="button"
              onClick={() => onSelect(activeProject)}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
              className="group flex flex-col items-center text-center cursor-pointer focus:outline-none"
            >
              <div className="inline-flex items-baseline gap-2.5">
                <span className="font-black text-2xl sm:text-3xl text-transparent bg-clip-text bg-gradient-to-r from-[#C084FC] via-[#A855F7] to-[#B600A8] leading-none drop-shadow-[0_0_15px_rgba(192,132,252,0.3)] shrink-0">
                  {activeProject.number}
                </span>
                <span className="text-lg sm:text-xl font-black uppercase tracking-tight leading-none text-slate-900 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-300 transition-colors">
                  {activeProject.name}
                </span>
                <ArrowUpRight className="w-4 h-4 self-center text-purple-500 opacity-70 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </div>
              <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-slate-600 dark:text-[#8E97A0] mt-0.5 max-w-xl">
                {activeProject.subtitle}
              </p>
            </motion.button>
          </AnimatePresence>
        </div>
      )}
    </div>
  );
};

export default ConcaveCarousel;
