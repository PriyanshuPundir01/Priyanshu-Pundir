import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  FileCode2,
  Github,
  Layers,
  ZoomIn,
} from 'lucide-react';
import { projectsData, type ProjectItem } from '../data/projects';
import ProjectLightboxModal from './ProjectLightboxModal';
import ProjectSpecModal, { getProjectGallery } from './ProjectSpecModal';
import ThemeToggle from './ThemeToggle';
import FooterSection from './FooterSection';

interface ProjectCaseStudyPageProps {
  project: ProjectItem;
  onBackToAllProjects: () => void;
  onBackToPortfolio: () => void;
  onSelectProject: (project: ProjectItem) => void;
  onResumeClick: () => void;
  onInquiryClick: () => void;
}

export const ProjectCaseStudyPage: React.FC<ProjectCaseStudyPageProps> = ({
  project,
  onBackToAllProjects,
  onBackToPortfolio,
  onSelectProject,
  onResumeClick,
  onInquiryClick,
}) => {
  const [previewImage, setPreviewImage] = useState<{ url: string; title: string } | null>(null);
  const [isSpecOpen, setIsSpecOpen] = useState(false);

  const currentIdx = projectsData.findIndex((p) => p.slug === project.slug);
  const prevProject = projectsData[(currentIdx - 1 + projectsData.length) % projectsData.length];
  const nextProject = projectsData[(currentIdx + 1) % projectsData.length];

  const galleryShots = getProjectGallery(project);
  const gridColsClass =
    galleryShots.length === 4 || galleryShots.length === 8
      ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
      : 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3';

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#0C0C0C] text-[#0F172A] dark:text-[#D7E2EA] transition-colors duration-300">
      {/* Sticky Case Study Navigation Header */}
      <header className="sticky top-0 z-30 backdrop-blur-xl bg-[#F8FAFC]/85 dark:bg-[#0C0C0C]/85 border-b border-slate-200 dark:border-white/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-10 h-16 sm:h-20 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <button
              id="case-study-back-projects-btn"
              type="button"
              onClick={onBackToAllProjects}
              className="rounded-full border border-slate-300 dark:border-white/15 bg-white dark:bg-white/5 hover:border-purple-500/50 hover:bg-purple-500/10 px-4 py-2 text-xs font-mono font-bold uppercase tracking-wider text-slate-800 dark:text-white inline-flex items-center gap-2 transition-all cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5 text-purple-500" />
              <span>All Projects</span>
            </button>
            <button
              type="button"
              onClick={onBackToPortfolio}
              className="hidden sm:inline-flex rounded-full border border-slate-200 dark:border-white/10 bg-transparent hover:bg-slate-200/50 dark:hover:bg-white/5 px-3.5 py-2 text-xs font-mono uppercase tracking-wider text-slate-600 dark:text-[#8E97A0] hover:text-slate-900 dark:hover:text-white transition-all cursor-pointer"
            >
              Home
            </button>
          </div>

          <div className="flex items-center gap-3">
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

      <main className="max-w-6xl mx-auto px-5 sm:px-8 md:px-10 pt-10 sm:pt-14 pb-24">
        <motion.div
          key={project.slug}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col gap-10"
        >
          {/* Hero Header */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-black/10 dark:border-white/10">
            <div className="flex flex-col gap-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-700 dark:text-purple-300 text-[11px] font-mono uppercase tracking-widest w-fit">
                <Layers className="w-3.5 h-3.5" />
                <span>CASE STUDY {project.number} // {project.category}</span>
              </div>

              <h1
                className="hero-heading font-black uppercase leading-none tracking-tight"
                style={{ fontSize: 'clamp(2.25rem, 6vw, 4.5rem)' }}
              >
                {project.name}
              </h1>

              <p className="text-xs sm:text-sm font-mono uppercase tracking-[0.2em] text-slate-500 dark:text-[#8E97A0]">
                {project.subtitle}
              </p>

              <p className="text-sm sm:text-base text-slate-700 dark:text-[#C4D0DA] max-w-3xl leading-relaxed font-light mt-1">
                {project.description}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-black/15 dark:border-white/20 bg-white dark:bg-white/5 hover:bg-black/5 dark:hover:bg-white/10 text-slate-800 dark:text-white px-4 py-2.5 text-xs uppercase font-semibold tracking-wider inline-flex items-center gap-2 transition-all"
              >
                <Github className="w-4 h-4" />
                <span>GitHub Repo</span>
              </a>

              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-gradient-to-r from-[#9333EA] to-[#A855F7] text-white hover:opacity-90 px-5 py-2.5 text-xs uppercase font-bold tracking-wider inline-flex items-center gap-2 shadow-lg shadow-purple-900/30 transition-all"
                >
                  <span>Live Deployment</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              )}

              <button
                type="button"
                onClick={() => setIsSpecOpen(true)}
                className="rounded-full border border-purple-500/40 bg-purple-500/10 hover:bg-purple-500/20 text-purple-700 dark:text-purple-300 px-4 py-2.5 text-xs uppercase font-mono font-bold tracking-wider inline-flex items-center gap-2 transition-all cursor-pointer"
              >
                <FileCode2 className="w-4 h-4" />
                <span>Telemetry Console</span>
              </button>
            </div>
          </div>

          {/* Impact Metric Highlight */}
          <div className="rounded-2xl border border-purple-300 dark:border-purple-500/30 bg-purple-50/80 dark:bg-[#150E26]/60 p-5 sm:p-6">
            <div className="flex items-center gap-2 text-purple-700 dark:text-purple-300 font-mono text-xs font-bold uppercase tracking-wider mb-2">
              <Activity className="w-4 h-4 animate-pulse" />
              <span>KEY OUTCOME &amp; ARCHITECTURAL IMPACT</span>
            </div>
            <p className="text-sm sm:text-base md:text-lg text-slate-900 dark:text-white leading-relaxed font-normal">
              &ldquo;{project.impactQuote}&rdquo;
            </p>
          </div>

          {/* Sequenced Complete Interface & GitHub Repository Showcase */}
          <div className="flex flex-col gap-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-slate-500 dark:text-[#8E97A0]">
                // INTERFACE &amp; SYSTEM WALKTHROUGH ({galleryShots.length} SCREENS)
              </h2>
              <span className="text-[11px] font-mono uppercase tracking-wider text-purple-600 dark:text-purple-300">
                Click any screen to zoom full resolution
              </span>
            </div>
            <div className={`grid ${gridColsClass} gap-5`}>
              {galleryShots.map((shot) => (
                <div
                  key={`${shot.url}-${shot.label}`}
                  onClick={() => setPreviewImage({ url: shot.url, title: `${project.name} — ${shot.label}` })}
                  className="group rounded-2xl border border-slate-300/80 dark:border-white/15 bg-white dark:bg-[#080A0F] overflow-hidden shadow-lg cursor-pointer flex flex-col"
                >
                  <div className="aspect-video w-full bg-slate-100 dark:bg-[#07090E] relative flex items-center justify-center p-1.5 overflow-hidden">
                    <img
                      src={shot.url}
                      alt={`${project.name} ${shot.label}`}
                      loading="lazy"
                      className={`w-full h-full rounded-xl group-hover:scale-[1.02] transition-transform duration-300 ${
                        shot.orientation === 'portrait'
                          ? 'object-cover object-top'
                          : 'object-contain'
                      }`}
                    />
                    {shot.orientation === 'portrait' && (
                      <span className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-full bg-black/70 text-white text-[9px] font-mono uppercase tracking-wider border border-white/15">
                        Full Page
                      </span>
                    )}
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
                      <span className="p-2.5 rounded-full bg-white/20 backdrop-blur-md text-white">
                        <ZoomIn className="w-5 h-5" />
                      </span>
                    </div>
                  </div>
                  <div className="px-4 py-2.5 border-t border-black/5 dark:border-white/10 text-[11px] font-mono uppercase tracking-wider text-slate-600 dark:text-[#8E97A0] truncate">
                    {shot.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 3-Stage Architecture Breakdown */}
          <div className="flex flex-col gap-4">
            <h2 className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-slate-500 dark:text-[#8E97A0]">
              // SYSTEM ARCHITECTURE STAGES
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {project.architectureStages.map((stage, idx) => (
                <div
                  key={stage.stage}
                  className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#11131B] p-5 shadow-sm flex flex-col justify-between gap-3"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="px-2.5 py-0.5 rounded text-[10px] font-mono font-bold bg-purple-500/10 text-purple-700 dark:text-purple-300 border border-purple-500/25">
                        {stage.stage}
                      </span>
                      <span className="text-xs font-mono text-slate-400 dark:text-[#8E97A0]">
                        0{idx + 1}/03
                      </span>
                    </div>
                    <h3 className="text-base font-bold uppercase text-slate-900 dark:text-white tracking-tight mb-2">
                      {stage.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-[#9AA5B1] leading-relaxed font-light">
                      {stage.detail}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-black/5 dark:border-white/5 flex items-center gap-1.5 text-[11px] font-mono text-emerald-600 dark:text-emerald-400">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Verified Stage</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Tech Stack */}
          <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#11131B] p-5 sm:p-6">
            <h2 className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-slate-500 dark:text-[#8E97A0] mb-3.5">
              // CORE TECHNOLOGIES &amp; MODE ({project.demoMode})
            </h2>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-3.5 py-1.5 rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-xs sm:text-sm font-mono text-slate-800 dark:text-white"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Previous / Next Case Study Navigation */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-black/10 dark:border-white/10">
            <button
              type="button"
              onClick={() => onSelectProject(prevProject)}
              className="group text-left rounded-2xl border border-slate-200 dark:border-white/10 hover:border-purple-500/50 bg-white dark:bg-[#11131B] p-5 transition-all cursor-pointer flex items-center justify-between gap-4"
            >
              <div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500 dark:text-[#8E97A0] block mb-1">
                  ← Previous Case Study
                </span>
                <span className="text-base sm:text-lg font-black uppercase text-slate-900 dark:text-white group-hover:text-purple-500 transition-colors">
                  {prevProject.number} · {prevProject.name}
                </span>
              </div>
              <ArrowLeft className="w-5 h-5 text-slate-400 group-hover:text-purple-500 transition-transform group-hover:-translate-x-1 shrink-0" />
            </button>

            <button
              type="button"
              onClick={() => onSelectProject(nextProject)}
              className="group text-right rounded-2xl border border-slate-200 dark:border-white/10 hover:border-purple-500/50 bg-white dark:bg-[#11131B] p-5 transition-all cursor-pointer flex items-center justify-between gap-4"
            >
              <ArrowRight className="w-5 h-5 text-slate-400 group-hover:text-purple-500 transition-transform group-hover:translate-x-1 shrink-0" />
              <div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500 dark:text-[#8E97A0] block mb-1">
                  Next Case Study →
                </span>
                <span className="text-base sm:text-lg font-black uppercase text-slate-900 dark:text-white group-hover:text-purple-500 transition-colors">
                  {nextProject.number} · {nextProject.name}
                </span>
              </div>
            </button>
          </div>
        </motion.div>
      </main>

      <FooterSection onResumeClick={onResumeClick} onInquiryClick={onInquiryClick} />

      <ProjectLightboxModal previewImage={previewImage} onClose={() => setPreviewImage(null)} />

      <ProjectSpecModal
        project={isSpecOpen ? project : null}
        onClose={() => setIsSpecOpen(false)}
        onPreviewImage={(url, title) => setPreviewImage({ url, title })}
      />
    </div>
  );
};

export default ProjectCaseStudyPage;
