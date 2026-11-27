import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowUpRight, ChevronLeft, ChevronRight, FileCode2, Github, LayoutGrid, Layers, Orbit, ZoomIn } from 'lucide-react';
import { projectsData, type ProjectItem } from '../data/projects';
import ConcaveCarousel from './ConcaveCarousel';
import ProjectSpecModal, { getProjectGallery } from './ProjectSpecModal';
import ProjectLightboxModal from './ProjectLightboxModal';
import ThemeToggle from './ThemeToggle';
import FooterSection from './FooterSection';

interface AllProjectsPageProps {
  onBackToPortfolio: () => void;
  onOpenCaseStudy: (project: ProjectItem) => void;
  onResumeClick: () => void;
  onInquiryClick: () => void;
}

type FilterKey = 'ALL' | 'AI' | 'SECURITY' | 'SYSTEMS';

const FILTER_OPTIONS: { key: FilterKey; label: string; count: number }[] = [
  { key: 'ALL', label: 'All Projects', count: 9 },
  { key: 'AI', label: 'AI & RAG', count: 3 },
  { key: 'SECURITY', label: 'Cybersecurity', count: 3 },
  { key: 'SYSTEMS', label: 'Systems & Web', count: 3 },
];

function matchesFilter(project: ProjectItem, filter: FilterKey): boolean {
  if (filter === 'ALL') return true;
  const cat = `${project.category} ${project.subtitle}`.toLowerCase();
  if (filter === 'AI') return cat.includes('ai') || cat.includes('rag');
  if (filter === 'SECURITY') return cat.includes('security') || cat.includes('cryptography');
  return cat.includes('financial') || cat.includes('automotive') || cat.includes('media');
}

interface UniformProjectCardProps {
  project: ProjectItem;
  index: number;
  onPreviewImage: (url: string, title: string) => void;
  onOpenSpec: (project: ProjectItem) => void;
  onOpenCaseStudy: (project: ProjectItem) => void;
}

const UniformProjectCard: React.FC<UniformProjectCardProps> = ({
  project,
  index,
  onPreviewImage,
  onOpenSpec,
  onOpenCaseStudy,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const slides = useMemo(() => getProjectGallery(project), [project]);

  const [activeSlide, setActiveSlide] = useState(0);
  const [pull, setPull] = useState({
    rotateX: 0,
    rotateY: 0,
    normX: 0,
    normY: 0,
    edgeX: 50,
    edgeY: 50,
    isHovered: false,
  });

  // Auto-cycle project images with fade/slide transition; pauses immediately while cursor hovers over card
  useEffect(() => {
    if (pull.isHovered) return undefined;

    let intervalId: number | undefined;
    const startDelay = window.setTimeout(() => {
      intervalId = window.setInterval(() => {
        setActiveSlide((prev) => (prev + 1) % slides.length);
      }, 2800);
    }, (index % 3) * 450);

    return () => {
      window.clearTimeout(startDelay);
      if (intervalId !== undefined) window.clearInterval(intervalId);
    };
  }, [index, pull.isHovered, slides.length]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const normX = (x - centerX) / centerX;
    const normY = (y - centerY) / centerY;

    setPull({
      rotateX: -normY * 6.5,
      rotateY: normX * 7.5,
      normX,
      normY,
      edgeX: (x / rect.width) * 100,
      edgeY: (y / rect.height) * 100,
      isHovered: true,
    });
  };

  const handleMouseLeave = () => {
    setPull({
      rotateX: 0,
      rotateY: 0,
      normX: 0,
      normY: 0,
      edgeX: 50,
      edgeY: 50,
      isHovered: false,
    });
  };

  const currentSlide = slides[activeSlide] ?? slides[0];
  const visibleTechs = project.techStack.slice(0, 4);
  const extraTechCount = Math.max(0, project.techStack.length - visibleTechs.length);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.05, 0.3) }}
      style={{ perspective: '1100px' }}
      className="h-full"
    >
      <article
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="group relative h-full rounded-[26px] border-2 border-slate-300/80 dark:border-white/15 bg-white dark:bg-[#11131A] p-5 flex flex-col justify-between gap-4 will-change-transform select-none"
        style={{
          transform: pull.isHovered
            ? `rotateX(${pull.rotateX}deg) rotateY(${pull.rotateY}deg) translateZ(16px) translateY(-4px) scale3d(1.03, 1.03, 1.03)`
            : 'rotateX(0deg) rotateY(0deg) translateZ(0px) translateY(0px) scale3d(1, 1, 1)',
          transformStyle: 'preserve-3d',
          transition: pull.isHovered
            ? 'transform 0.09s ease-out, box-shadow 0.14s ease-out, border-color 0.2s ease-out'
            : 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.5s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.3s ease-out',
          boxShadow: pull.isHovered
            ? `${-pull.normX * 12}px ${16 - pull.normY * 8}px 36px rgba(0, 0, 0, 0.55), 0 0 28px rgba(168, 85, 247, 0.32)`
            : '0 14px 35px rgba(0, 0, 0, 0.14)',
          borderColor: pull.isHovered ? 'rgba(192, 132, 252, 0.55)' : undefined,
        }}
      >
        {/* Dynamic Weighted Edge Rim Highlight (illuminates edge closest to cursor) */}
        <div
          className="pointer-events-none absolute -inset-[2px] rounded-[26px] transition-opacity duration-200 z-20"
          style={{
            opacity: pull.isHovered ? 1 : 0,
            background: `radial-gradient(circle 160px at ${pull.edgeX}% ${pull.edgeY}%, #C084FC, rgba(0, 210, 255, 0.5) 28%, transparent 72%)`,
            mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
            maskComposite: 'exclude',
            WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
            WebkitMaskComposite: 'xor',
            padding: '2px',
          }}
        />

        {/* Dynamic Internal Weighted Halo */}
        <div
          className="pointer-events-none absolute inset-0 rounded-[26px] transition-opacity duration-300 z-0"
          style={{
            opacity: pull.isHovered ? 1 : 0,
            background: `radial-gradient(circle 220px at ${pull.edgeX}% ${pull.edgeY}%, rgba(168, 85, 247, 0.16), transparent 72%)`,
          }}
        />

        <div className="relative z-10 flex flex-col gap-3.5">
          {/* Top Row: Number + Language Pill */}
          <div className="flex items-center justify-between gap-2">
            <span className="font-black text-2xl text-transparent bg-clip-text bg-gradient-to-r from-[#C084FC] via-[#A855F7] to-[#B600A8] leading-none">
              {project.number}
            </span>
            <span className="px-2.5 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider bg-purple-500/10 text-purple-700 dark:text-purple-300 border border-purple-500/25 truncate max-w-[190px]">
              {project.language}
            </span>
          </div>

          {/* Fixed-height Title & Subtitle */}
          <div
            onClick={() => onOpenCaseStudy(project)}
            className="min-h-[3.25rem] cursor-pointer group/title"
          >
            <h2 className="text-xl font-black uppercase text-slate-900 dark:text-white group-hover/title:text-purple-500 tracking-tight leading-snug truncate transition-colors">
              {project.name}
            </h2>
            <span className="text-[11px] font-mono uppercase tracking-wider text-slate-500 dark:text-[#8E97A0] block truncate mt-0.5">
              {project.subtitle}
            </span>
          </div>

          {/* Uniform 16:9 Stage with Auto Fade+Slide Transitions (pauses & zooms on hover) */}
          <div className="flex flex-col gap-2">
            <div
              onClick={() =>
                onPreviewImage(currentSlide.url, `${project.name} — ${currentSlide.label}`)
              }
              className="w-full aspect-video relative overflow-hidden rounded-2xl border border-black/15 dark:border-white/15 bg-slate-100 dark:bg-[#07090E] cursor-pointer flex items-center justify-center"
            >
              <AnimatePresence mode="wait">
                <motion.img
                  key={currentSlide.url}
                  src={currentSlide.url}
                  alt={`${project.name} ${currentSlide.label}`}
                  initial={{ opacity: 0, x: 18, scale: 0.99 }}
                  animate={{
                    opacity: 1,
                    x: 0,
                    scale: pull.isHovered ? 1.06 : 1,
                  }}
                  exit={{ opacity: 0, x: -18 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className={`w-full h-full ${
                    currentSlide.orientation === 'portrait'
                      ? 'object-cover object-top'
                      : 'object-contain'
                  }`}
                />
              </AnimatePresence>

              {/* Pause / Zoom badge on hover */}
              <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
                <span className="p-2 rounded-full bg-white/20 backdrop-blur-md text-white">
                  <ZoomIn className="w-4 h-4" />
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between gap-2 px-2 py-1.5 rounded-xl bg-slate-100 dark:bg-white/[0.03] border border-slate-200 dark:border-white/10">
              <button
                type="button"
                onClick={() => setActiveSlide((prev) => (prev - 1 + slides.length) % slides.length)}
                aria-label="Previous image"
                className="w-6 h-6 rounded-full border border-slate-300 dark:border-white/15 bg-white dark:bg-white/5 hover:border-purple-500/60 flex items-center justify-center text-slate-700 dark:text-white cursor-pointer shrink-0 transition-colors"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
              </button>

              <div className="flex items-center gap-1 min-w-0 overflow-hidden">
                <span className="text-[10px] font-mono text-slate-600 dark:text-[#C4D0DA] truncate">
                  {String(activeSlide + 1).padStart(2, '0')}/{String(slides.length).padStart(2, '0')} · {currentSlide.label.replace(/^\d+\s*·\s*/, '')}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setActiveSlide((prev) => (prev + 1) % slides.length)}
                aria-label="Next image"
                className="w-6 h-6 rounded-full border border-slate-300 dark:border-white/15 bg-white dark:bg-white/5 hover:border-purple-500/60 flex items-center justify-center text-slate-700 dark:text-white cursor-pointer shrink-0 transition-colors"
              >
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Uniform 3-Line Clamped Description */}
          <p className="text-xs sm:text-[13px] text-slate-600 dark:text-[#B8C4CE] leading-relaxed font-light line-clamp-3 min-h-[3.9rem]">
            {project.description}
          </p>

          {/* Consistent Tech Stack Row */}
          <div className="flex flex-wrap items-center gap-1.5 min-h-[2rem]">
            {visibleTechs.map((tech) => (
              <span
                key={tech}
                className="px-2 py-0.5 rounded-md text-[10px] font-mono bg-slate-100 dark:bg-[#181C27] text-slate-700 dark:text-[#9AA5B1] border border-slate-200 dark:border-white/10"
              >
                {tech}
              </span>
            ))}
            {extraTechCount > 0 && (
              <span className="px-2 py-0.5 rounded-md text-[10px] font-mono bg-purple-500/10 text-purple-700 dark:text-purple-300 border border-purple-500/20">
                +{extraTechCount}
              </span>
            )}
          </div>
        </div>

        {/* Aligned Action Bar */}
        <div className="relative z-10 flex items-center gap-2 pt-3 border-t border-black/10 dark:border-white/10 mt-auto">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-black/15 dark:border-white/20 bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 text-slate-800 dark:text-white px-3 py-1.5 text-[11px] uppercase font-semibold tracking-wider transition-all inline-flex items-center gap-1.5"
          >
            <Github className="w-3.5 h-3.5 opacity-80" />
            <span>GITHUB</span>
          </a>

          <button
            type="button"
            onClick={() => onOpenCaseStudy(project)}
            className="rounded-full bg-gradient-to-r from-[#9333EA] to-[#A855F7] text-white hover:opacity-90 px-3 py-1.5 text-[11px] uppercase font-bold tracking-wider transition-all inline-flex items-center gap-1 shadow-md shadow-purple-900/25 cursor-pointer"
          >
            <span>CASE STUDY</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={() => onOpenSpec(project)}
            className="rounded-full border border-purple-500/40 bg-purple-500/10 hover:bg-purple-500/20 text-purple-600 dark:text-purple-300 px-3 py-1.5 text-[11px] uppercase font-mono font-bold tracking-wider transition-all inline-flex items-center gap-1 cursor-pointer ml-auto"
          >
            <FileCode2 className="w-3.5 h-3.5 text-purple-500 dark:text-purple-400" />
            <span>SPEC</span>
          </button>
        </div>
      </article>
    </motion.div>
  );
};

export const AllProjectsPage: React.FC<AllProjectsPageProps> = ({
  onBackToPortfolio,
  onOpenCaseStudy,
  onResumeClick,
  onInquiryClick,
}) => {
  const [activeFilter, setActiveFilter] = useState<FilterKey>('ALL');
  const [viewMode, setViewMode] = useState<'rotunda' | 'grid'>('rotunda');
  const [previewImage, setPreviewImage] = useState<{ url: string; title: string } | null>(null);
  const [selectedSpecProject, setSelectedSpecProject] = useState<ProjectItem | null>(null);

  const filteredProjects = useMemo(
    () => projectsData.filter((project) => matchesFilter(project, activeFilter)),
    [activeFilter]
  );

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#0C0C0C] text-[#0F172A] dark:text-[#D7E2EA] transition-colors duration-300">
      {/* Top Sticky Navigation Bar */}
      <header className="sticky top-0 z-30 backdrop-blur-xl bg-[#F8FAFC]/85 dark:bg-[#0C0C0C]/85 border-b border-slate-200 dark:border-white/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-10 h-16 sm:h-20 flex items-center justify-between gap-4">
          <button
            id="back-to-portfolio-btn"
            type="button"
            onClick={onBackToPortfolio}
            className="rounded-full border border-slate-300 dark:border-white/15 bg-white dark:bg-white/5 hover:border-purple-500/50 hover:bg-purple-500/10 px-4 py-2 text-xs sm:text-sm font-mono font-bold uppercase tracking-wider text-slate-800 dark:text-white inline-flex items-center gap-2 transition-all cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 text-purple-500" />
            <span>Back to Portfolio</span>
          </button>

          <div className="flex items-center gap-2.5">
            {/* View Mode Toggle: Concave Rotunda vs 3x3 Grid */}
            <div className="flex items-center gap-1 p-1 rounded-full bg-slate-200/80 dark:bg-white/5 border border-slate-300 dark:border-white/10">
              <button
                id="view-rotunda-btn"
                type="button"
                onClick={() => setViewMode('rotunda')}
                className={`px-3 py-1.5 rounded-full text-[11px] font-mono font-bold uppercase tracking-wider inline-flex items-center gap-1.5 transition-all cursor-pointer ${
                  viewMode === 'rotunda'
                    ? 'bg-gradient-to-r from-[#9333EA] to-[#A855F7] text-white shadow-sm'
                    : 'text-slate-600 dark:text-[#8E97A0] hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <Orbit className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Rotunda</span>
              </button>
              <button
                id="view-grid-btn"
                type="button"
                onClick={() => setViewMode('grid')}
                className={`px-3 py-1.5 rounded-full text-[11px] font-mono font-bold uppercase tracking-wider inline-flex items-center gap-1.5 transition-all cursor-pointer ${
                  viewMode === 'grid'
                    ? 'bg-gradient-to-r from-[#9333EA] to-[#A855F7] text-white shadow-sm'
                    : 'text-slate-600 dark:text-[#8E97A0] hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Grid</span>
              </button>
            </div>

            <button
              type="button"
              onClick={onResumeClick}
              className="hidden sm:inline-flex items-center gap-2 rounded-full border border-[#00D2FF]/40 bg-[#00D2FF]/10 hover:bg-[#00D2FF]/20 px-4 py-2 text-xs font-mono font-bold uppercase tracking-wider text-cyan-800 dark:text-[#00D2FF] transition-all cursor-pointer"
            >
              <span>Resume</span>
            </button>
            <ThemeToggle className="inline-flex" />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-5 sm:px-8 md:px-10 pt-10 sm:pt-14 pb-20">
        {/* Page Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 sm:mb-10">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-700 dark:text-purple-300 text-[11px] font-mono uppercase tracking-widest mb-3">
              <Layers className="w-3.5 h-3.5" />
              <span>ROTUNDA ARCHIVE // {projectsData.length} PROJECTS</span>
            </div>
            <h1
              className="hero-heading font-black uppercase leading-none tracking-tight"
              style={{ fontSize: 'clamp(2.4rem, 6vw, 4.75rem)' }}
            >
              More Projects
            </h1>
            <p className="text-sm sm:text-base text-slate-600 dark:text-[#8E97A0] max-w-xl mt-2.5 font-light leading-relaxed">
              Interactive 3D concave gallery featuring all production builds. Scroll or drag to orbit, or click any card for its full case study.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap lg:flex-nowrap items-center gap-2 shrink-0">
            {FILTER_OPTIONS.map((option) => {
              const isActive = activeFilter === option.key;
              return (
                <button
                  key={option.key}
                  type="button"
                  onClick={() => setActiveFilter(option.key)}
                  className={`px-3.5 py-2 rounded-full text-xs font-mono font-bold uppercase tracking-wider transition-all cursor-pointer border inline-flex items-center gap-2 ${
                    isActive
                      ? 'bg-gradient-to-r from-[#9333EA] to-[#A855F7] text-white border-transparent shadow-md shadow-purple-900/25'
                      : 'bg-white dark:bg-[#141822] text-slate-700 dark:text-[#8E97A0] border-slate-200 dark:border-white/10 hover:border-purple-500/40'
                  }`}
                >
                  <span>{option.label}</span>
                  <span
                    className={`px-1.5 py-0.2 rounded-full text-[10px] ${
                      isActive ? 'bg-white/20 text-white' : 'bg-slate-100 dark:bg-white/10'
                    }`}
                  >
                    {option.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Concave Carousel (Rotunda + Drift) OR Symmetrical 3x3 Grid */}
        {viewMode === 'rotunda' ? (
          <ConcaveCarousel
            items={filteredProjects}
            preset="rotunda"
            autoplay="drift"
            driftSpeed={0.2}
            radius={14}
            aspect={1.25}
            dim={0.35}
            captions={true}
            onSelect={onOpenCaseStudy}
            onOpenSpec={(proj) => setSelectedSpecProject(proj)}
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 items-stretch">
            {filteredProjects.map((project, idx) => (
              <UniformProjectCard
                key={project.number}
                project={project}
                index={idx}
                onPreviewImage={(url, title) => setPreviewImage({ url, title })}
                onOpenSpec={(proj) => setSelectedSpecProject(proj)}
                onOpenCaseStudy={onOpenCaseStudy}
              />
            ))}
          </div>
        )}
      </main>

      <FooterSection
        onResumeClick={onResumeClick}
        onInquiryClick={onInquiryClick}
      />

      <ProjectLightboxModal
        previewImage={previewImage}
        onClose={() => setPreviewImage(null)}
      />

      <ProjectSpecModal
        project={selectedSpecProject}
        onClose={() => setSelectedSpecProject(null)}
        onPreviewImage={(url, title) => setPreviewImage({ url, title })}
      />
    </div>
  );
};

export default AllProjectsPage;
