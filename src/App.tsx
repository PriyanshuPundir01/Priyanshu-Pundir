import React, { useEffect, useState } from 'react';
import HeroSection from './components/HeroSection';
import MarqueeSection from './components/MarqueeSection';
import AboutSection from './components/AboutSection';
import ServicesSection from './components/ServicesSection';
import ProjectsSection from './components/ProjectsSection';
import AllProjectsPage from './components/AllProjectsPage';
import ProjectCaseStudyPage from './components/ProjectCaseStudyPage';
import FooterSection from './components/FooterSection';
import ResumeModal from './components/ResumeModal';
import ProjectInquiryModal from './components/ProjectInquiryModal';
import { ThemeProvider } from './context/ThemeContext';
import { projectsData, type ProjectItem } from './data/projects';

export const App: React.FC = () => {
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);
  const [isInquiryModalOpen, setIsInquiryModalOpen] = useState(false);
  const [selectedInquiryService, setSelectedInquiryService] = useState<string | undefined>(undefined);
  const [currentPath, setCurrentPath] = useState<string>(() => window.location.pathname);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleOpenAllProjects = () => {
    window.history.pushState({}, '', '/projects');
    setCurrentPath('/projects');
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const handleOpenCaseStudy = (project: ProjectItem) => {
    const targetPath = `/projects/${project.slug}`;
    window.history.pushState({}, '', targetPath);
    setCurrentPath(targetPath);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const handleBackToPortfolio = () => {
    window.history.pushState({}, '', '/');
    setCurrentPath('/');
    requestAnimationFrame(() => {
      const projectsElem = document.getElementById('projects');
      if (projectsElem) {
        projectsElem.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.scrollTo({ top: 0 });
      }
    });
  };

  const handleOpenInquiry = (serviceName?: string) => {
    setSelectedInquiryService(serviceName);
    setIsInquiryModalOpen(true);
  };

  const handleScrollToContact = () => {
    const contactElem = document.getElementById('contact');
    if (contactElem) {
      contactElem.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.location.hash = 'contact';
    }
  };

  const caseStudyMatch = currentPath.startsWith('/projects/')
    ? projectsData.find((p) => `/projects/${p.slug}` === currentPath)
    : undefined;
  const isProjectsPage = currentPath === '/projects';

  return (
    <ThemeProvider>
      <div
        className="bg-[#FAFAFA] dark:bg-[#0C0C0C] text-[#18181B] dark:text-[#D7E2EA] font-['Kanit',sans-serif] min-h-screen selection:bg-[#B600A8]/30 selection:text-white transition-colors duration-300"
        style={{ overflowX: 'clip' }}
      >
        {caseStudyMatch ? (
          <ProjectCaseStudyPage
            project={caseStudyMatch}
            onBackToAllProjects={handleOpenAllProjects}
            onBackToPortfolio={handleBackToPortfolio}
            onSelectProject={handleOpenCaseStudy}
            onResumeClick={() => setIsResumeModalOpen(true)}
            onInquiryClick={() => handleOpenInquiry()}
          />
        ) : isProjectsPage ? (
          <AllProjectsPage
            onBackToPortfolio={handleBackToPortfolio}
            onOpenCaseStudy={handleOpenCaseStudy}
            onResumeClick={() => setIsResumeModalOpen(true)}
            onInquiryClick={() => handleOpenInquiry()}
          />
        ) : (
          <>
            {/* 1. Hero Section */}
            <HeroSection
              onResumeClick={() => setIsResumeModalOpen(true)}
              onContactClick={handleScrollToContact}
            />

            {/* 2. Tech Stack Marquee Section */}
            <MarqueeSection />

            {/* 3. About Section */}
            <AboutSection onContactClick={handleScrollToContact} />

            {/* 4. Services Section with Direct Inquire Trigger */}
            <ServicesSection onServiceSelect={(serviceName) => handleOpenInquiry(serviceName)} />

            {/* 5. Projects Section (5 featured cards + More Projects page link) */}
            <ProjectsSection onMoreProjects={handleOpenAllProjects} />

            {/* Footer / Contact Anchor */}
            <FooterSection
              onResumeClick={() => setIsResumeModalOpen(true)}
              onInquiryClick={() => handleOpenInquiry()}
            />
          </>
        )}

        {/* Interactive In-Portfolio Resume Modal with Download */}
        <ResumeModal
          isOpen={isResumeModalOpen}
          onClose={() => setIsResumeModalOpen(false)}
        />

        {/* Interactive Project Inquiry Form Modal with PDF Receipt */}
        <ProjectInquiryModal
          isOpen={isInquiryModalOpen}
          onClose={() => setIsInquiryModalOpen(false)}
          initialService={selectedInquiryService}
        />
      </div>
    </ThemeProvider>
  );
};

export default App;
