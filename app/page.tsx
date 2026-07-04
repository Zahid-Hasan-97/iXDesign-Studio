'use client';

import React, { useState, useEffect } from 'react';
import { Page } from '../types';
import { projectsData } from '../data';
import { peopleData, investigationsData, newsData } from '../data';

// Import your components
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Hero from '../components/Hero';
import FeaturedGrid from '../components/FeatureGrid';
import CultureSection from '../components/CultureSection';
import ProjectsPage from '../components/ProjectPage';
import ProjectDetailPage from '../components/ProjectDetailPage';
import PeoplePage from '../components/PeoplePage';
import PersonDetailPage from '../components/PersonalDetailPage';
import ServicePage from '../components/ServicePage';
import IdeasPage from '../components/IdeasPage';
import ResearchDetailPage from '../components/ResearchDetailPage';
import InvestigationDetailPage from '../components/InvestigationDetailPage';
import CareersPage from '../components/CareersPage';
import NewsPage from '../components/NewsPage';
import NewsDetailPage from '../components/NewsDetailPage';
import ContactPage from '../components/ContactPage';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [selectedPersonId, setSelectedPersonId] = useState<string | null>(null);
  const [selectedInvestigationId, setSelectedInvestigationId] = useState<string | null>(null);
  const [selectedNewsId, setSelectedNewsId] = useState<string | null>(null);

  // Scroll to top when page changes
  useEffect(() => {
    if (!window.location.hash) {
      window.scrollTo(0, 0);
    }
  }, [
    currentPage,
    selectedProjectId,
    selectedPersonId,
    selectedInvestigationId,
    selectedNewsId,
  ]);

  // Dynamic Browser Title
  useEffect(() => {
    let pageTitle = 'Home';

    if (currentPage === 'projectDetail' && selectedProjectId) {
      const project = projectsData.find(p => p.id === selectedProjectId);
      pageTitle = project ? project.title : 'Project';
    } else if (currentPage === 'personDetail' && selectedPersonId) {
      const person = peopleData.find(p => p.id === selectedPersonId);
      pageTitle = person ? person.name : 'Profile';
    } else if (currentPage === 'investigationDetail' && selectedInvestigationId) {
      const inv = investigationsData.find(i => i.id === selectedInvestigationId);
      pageTitle = inv ? inv.title : 'Investigation';
    } else if (currentPage === 'newsDetail' && selectedNewsId) {
      const article = newsData.find(n => n.id === selectedNewsId);
      pageTitle = article ? article.title : 'News';
    } else {
      const titles: Record<string, string> = {
        home: 'Home',
        projects: 'Projects',
        people: 'People',
        practice: 'Practice',
        service: 'Services',
        ideas: 'Ideas',
        careers: 'Careers',
        news: 'News',
        contact: 'Contact',
        researchDetail: 'Research & Investigations',
      };
      pageTitle = titles[currentPage] || 'Home';
    }

    document.title = `${pageTitle} - iXDesign Studio`;
  }, [
    currentPage,
    selectedProjectId,
    selectedPersonId,
    selectedInvestigationId,
    selectedNewsId,
  ]);

  // Browser Back/Forward Support (FIXED)
  useEffect(() => {
    // Only set initial state if there is none
    if (!window.history.state) {
      window.history.replaceState(
        {
          page: 'home',
          projectId: null,
          personId: null,
          investigationId: null,
          newsId: null,
        },
        ''
      );
    }

    const handlePopState = (event: PopStateEvent) => {
      const state = event.state;
      if (state) {
        setCurrentPage(state.page || 'home');
        setSelectedProjectId(state.projectId || null);
        setSelectedPersonId(state.personId || null);
        setSelectedInvestigationId(state.investigationId || null);
        setSelectedNewsId(state.newsId || null);
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Push state helper
  const pushStateAndNavigate = (
    page: Page,
    projectId: string | null = null,
    personId: string | null = null,
    investigationId: string | null = null,
    newsId: string | null = null
  ) => {
    const url = window.location.pathname;

    window.history.pushState(
      { page, projectId, personId, investigationId, newsId },
      '',
      url
    );

    setCurrentPage(page);
    setSelectedProjectId(projectId);
    setSelectedPersonId(personId);
    setSelectedInvestigationId(investigationId);
    setSelectedNewsId(newsId);
  };

  const navigateToPage = (page: Page) => {
    pushStateAndNavigate(page);
  };

  const navigateToServiceSection = (sectionId: string) => {
    window.history.pushState(
      {
        page: 'service',
        projectId: null,
        personId: null,
        investigationId: null,
        newsId: null,
      },
      '',
      `#${sectionId}`
    );

    if (currentPage !== 'service') {
      setCurrentPage('service');
    } else {
      const element = document.getElementById(sectionId);
      if (element) {
        window.scrollTo({
          top:
            element.getBoundingClientRect().top +
            window.scrollY -
            100,
          behavior: 'smooth',
        });
      }
    }
  };

  const navigateToProject = (id: string) => {
    pushStateAndNavigate('projectDetail', id);
  };

  const navigateToPerson = (id: string) => {
    pushStateAndNavigate('personDetail', null, id);
  };

  const navigateToInvestigation = (id: string) => {
    pushStateAndNavigate('investigationDetail', null, null, id);
  };

  const navigateToNews = (id: string) => {
    pushStateAndNavigate('newsDetail', null, null, null, id);
  };

  return (
    <div className="font-sans text-gray-900 antialiased selection:bg-gray-900 selection:text-white min-h-screen flex flex-col scroll-smooth">
      <Navbar currentPage={currentPage} navigateToPage={navigateToPage} />

      <main className="flex-grow">
        {currentPage === 'home' && (
          <div className="animate-in fade-in duration-500">
            <Hero />
            <FeaturedGrid
              onProjectClick={navigateToProject}
              navigateToPage={navigateToPage}
            />
            <CultureSection
              onLearnMore={() =>
                navigateToServiceSection('culture')
              }
            />
          </div>
        )}

        {currentPage === 'projects' && (
          <ProjectsPage onProjectClick={navigateToProject} />
        )}

        {currentPage === 'people' && (
          <PeoplePage onPersonClick={navigateToPerson} />
        )}

        {currentPage === 'service' && (
          <ServicePage navigateToPage={navigateToPage} />
        )}

        {currentPage === 'ideas' && (
          <IdeasPage
            navigateToPage={navigateToPage}
            onInvestigationClick={navigateToInvestigation}
          />
        )}

        {currentPage === 'researchDetail' && (
          <ResearchDetailPage
            navigateToPage={navigateToPage}
            onInvestigationClick={navigateToInvestigation}
          />
        )}

        {currentPage === 'investigationDetail' &&
          selectedInvestigationId && (
            <InvestigationDetailPage
              investigationId={selectedInvestigationId}
              navigateToPage={navigateToPage}
            />
          )}

        {currentPage === 'careers' && <CareersPage />}

        {currentPage === 'news' && (
          <NewsPage onNewsClick={navigateToNews} />
        )}

        {currentPage === 'newsDetail' &&
          selectedNewsId && (
            <NewsDetailPage
              newsId={selectedNewsId}
              navigateToPage={navigateToPage}
              onNavigateNews={navigateToNews}
            />
          )}

        {currentPage === 'contact' && <ContactPage />}

        {currentPage === 'projectDetail' &&
          selectedProjectId && (
            <ProjectDetailPage
              projectId={selectedProjectId}
              onNextProject={() => {
                const currentIndex =
                  projectsData.findIndex(
                    p => p.id === selectedProjectId
                  );
                const nextIndex =
                  (currentIndex + 1) %
                  projectsData.length;
                const nextId =
                  projectsData[nextIndex].id;

                pushStateAndNavigate(
                  'projectDetail',
                  nextId
                );
              }}
            />
          )}

        {currentPage === 'personDetail' &&
          selectedPersonId && (
            <PersonDetailPage
              personId={selectedPersonId}
              onProjectClick={navigateToProject}
              onBack={() =>
                navigateToPage('people')
              }
            />
          )}
      </main>

      <Footer navigateToPage={navigateToPage} />
    </div>
  );
}