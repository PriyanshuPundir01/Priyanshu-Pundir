import React, { useRef, useState } from 'react';
import { motion, useScroll, useSpring, useTransform, type MotionValue } from 'framer-motion';
import FadeIn from './FadeIn';
import { ArrowUpRight, Github, ZoomIn, FileCode2 } from 'lucide-react';
import ContactButton from './ContactButton';
import ProjectSpecModal from './ProjectSpecModal';
import ProjectLightboxModal from './ProjectLightboxModal';
import { projectsData, type ProjectItem } from '../data/projects';

export type { ProjectItem };

interface CardProps {
  project: ProjectItem;
  index: number;
  totalCards: number;
  progress: MotionValue<number>;
  onPreviewImage: (url: string, title: string) => void;
  onOpenSpec: (project: ProjectItem) => void;
}

const ProjectCard: React.FC<CardProps> = ({
  project,
  index,
  totalCards,
  progress,
  onPreviewImage,
  onOpenSpec,
}) => {
  const step = 1 / totalCards;
  const enterStart = Math.max(0, (index - 0.65) * step);
  const stickPoint = index * step;
  const targetScale = 1 - (totalCards - 1 - index) * 0.03;

  // Smooth bidirectional scale & depth motion for both scrolling down and scrolling up
  const scale = useTransform(
    progress,
    index === 0 ? [0, 1] : [enterStart, stickPoint, 1],
    index === 0 ? [1, targetScale] : [0.95, 1, targetScale]
  );

  const y = useTransform(
    progress,
    index === 0 ? [0, 1] : [enterStart, stickPoint, 1],
    index === 0
      ? [0, -14 * (totalCards - 1)]
      : [28, 0, -14 * (totalCards - 1 - index)]
  );

  return (
    <div
      className="h-[80vh] flex items-center justify-center sticky top-20 md:top-24 w-full max-w-6xl mx-auto"
      style={{
        top: `calc(3.25rem + ${index * 18}px)`,
      }}
    >
        <motion.div
          style={{
            scale,
            y,
            transformOrigin: 'top center',
          }}
          className="w-full rounded-[32px] sm:rounded-[40px] md:rounded-[46px] border-2 border-slate-300/80 dark:border-[#D7E2EA] bg-white dark:bg-[#0C0C0C] p-4 sm:p-5 md:p-7 shadow-xl dark:shadow-[0_24px_70px_rgba(0,0,0,0.85)] flex flex-col justify-between overflow-hidden transform-gpu will-change-transform"
        >
        {/* Top Header Row: Number + Title (Subtitle) + Tech Stack + Action Buttons */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3.5 pb-3 sm:pb-4 border-b border-black/10 dark:border-white/15 shrink-0">
          <div className="flex flex-col gap-2 min-w-0">
            <div className="flex items-baseline gap-3 sm:gap-4 flex-wrap">
              <span
                className="font-black text-transparent bg-clip-text bg-gradient-to-r from-[#C084FC] via-[#A855F7] to-[#B600A8] leading-none select-none tracking-tight drop-shadow-[0_0_15px_rgba(192,132,252,0.35)] shrink-0"
                style={{ fontSize: 'clamp(2.1rem, 4.5vw, 3.5rem)' }}
              >
                {project.number}
              </span>

              <div className="flex items-baseline gap-2 sm:gap-3 flex-wrap">
                <h3 className="text-slate-900 dark:text-white uppercase font-black text-xl sm:text-2xl md:text-3xl tracking-tight leading-none transition-colors">
                  {project.name}
                </h3>
                <span className="text-slate-500 dark:text-[#8E97A0] uppercase font-mono text-xs sm:text-sm tracking-wider">
                  ({project.subtitle})
                </span>
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5 pt-0.5">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-0.5 rounded-md text-[11px] font-mono bg-slate-100 dark:bg-[#141822] text-slate-700 dark:text-[#8E97A0] border border-slate-200 dark:border-white/10"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0 self-start lg:self-center">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-black/15 dark:border-white/20 bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 text-slate-800 dark:text-white px-3.5 py-1.5 sm:px-4 sm:py-2 text-xs uppercase font-semibold tracking-wider transition-all duration-200 inline-flex items-center gap-1.5"
            >
              <Github className="w-3.5 h-3.5 opacity-80" />
              <span>GITHUB</span>
            </a>

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-gradient-to-r from-[#9333EA] to-[#A855F7] text-white hover:opacity-90 px-3.5 py-1.5 sm:px-4 sm:py-2 text-xs uppercase font-bold tracking-wider transition-all duration-200 inline-flex items-center gap-1.5 shadow-md shadow-purple-900/30"
              >
                <span>LIVE PROJECT</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            )}

            <button
              type="button"
              onClick={() => onOpenSpec(project)}
              className="rounded-full border border-purple-500/40 bg-purple-500/10 hover:bg-purple-500/20 text-purple-600 dark:text-purple-300 hover:text-purple-800 dark:hover:text-white px-3.5 py-1.5 sm:px-4 sm:py-2 text-xs uppercase font-mono font-bold tracking-wider transition-all duration-200 inline-flex items-center gap-1.5 cursor-pointer shadow-[0_0_12px_rgba(168,85,247,0.2)] hover:shadow-[0_0_20px_rgba(168,85,247,0.4)]"
              title={`View ${project.name} Architecture Spec & Live Telemetry`}
            >
              <FileCode2 className="w-3.5 h-3.5 text-purple-500 dark:text-purple-400" />
              <span>SPEC</span>
            </button>
          </div>
        </div>

        {/* Bottom row: Matched 16:9 image frames with tight borders */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5 sm:gap-4 md:gap-5 pt-4 w-full items-center">
          <div className="md:col-span-4 flex flex-col gap-3 sm:gap-4">
            <div
              onClick={() => onPreviewImage(project.col1Img1, `${project.name} — 01`)}
              className="relative w-full aspect-video overflow-hidden rounded-2xl sm:rounded-[20px] border border-black/15 dark:border-white/20 bg-slate-100 dark:bg-[#07090E] group cursor-pointer shadow-lg flex items-center justify-center"
            >
              <img
                src={project.col1Img1}
                alt={`${project.name} step 1`}
                loading="lazy"
                className="w-full h-full object-contain group-hover:scale-[1.02] transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center pointer-events-none">
                <span className="p-2 rounded-full bg-white/20 backdrop-blur-md text-white">
                  <ZoomIn className="w-4 h-4" />
                </span>
              </div>
            </div>

            <div
              onClick={() => onPreviewImage(project.col1Img2, `${project.name} — 02`)}
              className="relative w-full aspect-video overflow-hidden rounded-2xl sm:rounded-[20px] border border-black/15 dark:border-white/20 bg-slate-100 dark:bg-[#07090E] group cursor-pointer shadow-lg flex items-center justify-center"
            >
              <img
                src={project.col1Img2}
                alt={`${project.name} step 2`}
                loading="lazy"
                className="w-full h-full object-contain group-hover:scale-[1.02] transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center pointer-events-none">
                <span className="p-2 rounded-full bg-white/20 backdrop-blur-md text-white">
                  <ZoomIn className="w-4 h-4" />
                </span>
              </div>
            </div>
          </div>

          <div
            onClick={() => onPreviewImage(project.col2Img, `${project.name} — Main View`)}
            className="md:col-span-8 relative w-full aspect-video overflow-hidden rounded-2xl sm:rounded-[24px] border border-black/15 dark:border-white/20 bg-slate-100 dark:bg-[#07090E] group cursor-pointer shadow-2xl flex items-center justify-center"
          >
            <img
              src={project.col2Img}
              alt={`${project.name} hero preview`}
              loading="lazy"
              className="w-full h-full object-contain group-hover:scale-[1.02] transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center pointer-events-none">
              <span className="p-2.5 sm:p-3 rounded-full bg-white/20 backdrop-blur-md text-white">
                <ZoomIn className="w-5 h-5 sm:w-6 sm:h-6" />
              </span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

const INITIAL_VISIBLE_PROJECTS = 5;

interface ProjectsSectionProps {
  onMoreProjects?: () => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ onMoreProjects }) => {
  const [previewImage, setPreviewImage] = useState<{ url: string; title: string } | null>(null);
  const [selectedSpecProject, setSelectedSpecProject] = useState<ProjectItem | null>(null);
  const stackRef = useRef<HTMLDivElement>(null);

  const featuredProjects = projectsData.slice(0, INITIAL_VISIBLE_PROJECTS);
  const totalProjects = projectsData.length;

  const { scrollYProgress } = useScroll({
    target: stackRef,
    offset: ['start start', 'end end'],
  });

  // Soft spring physics so upward and downward scroll transitions glide smoothly
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 70,
    damping: 22,
    mass: 0.45,
  });

  return (
    <section
      id="projects"
      className="bg-[#F1F5F9] dark:bg-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] -mt-10 sm:-mt-12 md:-mt-14 relative z-10 px-4 sm:px-6 md:px-10 pt-20 sm:pt-24 md:pt-28 pb-32 transition-colors duration-300"
    >
      <FadeIn delay={0} y={40} className="w-full text-center mb-14 sm:mb-18 md:mb-24">
        <h2
          className="hero-heading font-black uppercase leading-none tracking-tight text-center"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          Project
        </h2>
      </FadeIn>

      {/* 5 Featured Sticky Stacking Project Cards */}
      <div ref={stackRef} className="relative flex flex-col gap-10 sm:gap-14 pb-16">
        {featuredProjects.map((project, index) => (
          <ProjectCard
            key={project.number}
            project={project}
            index={index}
            totalCards={featuredProjects.length}
            progress={smoothProgress}
            onPreviewImage={(url, title) => setPreviewImage({ url, title })}
            onOpenSpec={(proj) => setSelectedSpecProject(proj)}
          />
        ))}
      </div>

      {/* More Projects Showcase CTA -> Opens dedicated /projects page */}
      {totalProjects > INITIAL_VISIBLE_PROJECTS && (
        <FadeIn delay={0.1} y={24} className="w-full pt-8 pb-6 flex flex-col items-center justify-center text-center gap-6">
          <h3 className="text-2xl sm:text-3xl md:text-4xl font-black uppercase tracking-tight text-slate-900 dark:text-white leading-tight">
            Explore All Engineering Projects
          </h3>

          <ContactButton
            label="More Projects"
            ariaLabel="More Projects - Explore all projects"
            onClick={onMoreProjects}
            href={undefined}
          />
        </FadeIn>
      )}

      <ProjectLightboxModal
        previewImage={previewImage}
        onClose={() => setPreviewImage(null)}
      />

      <ProjectSpecModal
        project={selectedSpecProject}
        onClose={() => setSelectedSpecProject(null)}
        onPreviewImage={(url, title) => setPreviewImage({ url, title })}
      />
    </section>
  );
};

export default ProjectsSection;
