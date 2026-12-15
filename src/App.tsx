import React from 'react';
import type { RouteRecord } from 'vite-react-ssg';
import { Outlet } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { HomePage } from './pages/HomePage';
import { FamilyWorshipPage } from './pages/FamilyWorshipPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { CaseStudiesPage } from './pages/CaseStudiesPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { TermsOfServicePage } from './pages/TermsOfServicePage';
import { LakeJacksonPage } from './pages/LakeJacksonPage';
import { BrazoriaCountyPage } from './pages/BrazoriaCountyPage';
import { GoogleWorkspaceStartupsPage } from './pages/GoogleWorkspaceStartupsPage';
import { LocalSeoTexasSabPage } from './pages/LocalSeoTexasSabPage';
import { ModeASsgFirebasePage } from './pages/ModeASsgFirebasePage';
import { ThankYouPage } from './pages/ThankYouPage';
import { AppsPage } from './pages/AppsPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { Footer } from './components/Footer';
import { ScrollToTop } from './components/ScrollToTop';

const Layout = () => (
  <div className="min-h-screen bg-charcoal-950 text-cream font-sans selection:bg-gold/30 selection:text-gold overflow-x-hidden">
    <a href="#main-content" className="skip-to-content">
      Skip to content
    </a>
    <ScrollToTop />
    <Navbar />
    <Outlet />
    <Footer />
  </div>
);

export const routes: RouteRecord[] = [
  {
    path: '/',
    element: <Layout />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: 'family-worship-assistant',
        element: <FamilyWorshipPage />,
      },
      {
        path: 'about',
        element: <AboutPage />,
      },
      {
        path: 'case-studies',
        element: <CaseStudiesPage />,
      },
      {
        path: 'contact',
        element: <ContactPage />,
      },
      {
        path: 'privacy-policy',
        element: <PrivacyPolicyPage />,
      },
      {
        path: 'terms-of-service',
        element: <TermsOfServicePage />,
      },
      {
        path: 'services/lake-jackson-tx',
        element: <LakeJacksonPage />,
      },
      {
        path: 'services/brazoria-county-tx',
        element: <BrazoriaCountyPage />,
      },
      {
        path: 'guides/google-workspace-for-startups',
        element: <GoogleWorkspaceStartupsPage />,
      },
      {
        path: 'guides/local-seo-texas-service-area',
        element: <LocalSeoTexasSabPage />,
      },
      {
        path: 'guides/mode-a-ssg-firebase-hosting',
        element: <ModeASsgFirebasePage />,
      },
      {
        path: 'thank-you',
        element: <ThankYouPage />,
      },
      {
        path: 'apps',
        element: <AppsPage />,
      },
      {
        path: '404',
        element: <NotFoundPage />,
      },
      {
        path: '*',
        element: <NotFoundPage />,
      }
    ]
  }
];