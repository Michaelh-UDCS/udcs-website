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
import { GoogleWorkspaceStartupsPage } from './pages/GoogleWorkspaceStartupsPage';
import { ThankYouPage } from './pages/ThankYouPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { DemoPage } from './pages/DemoPage';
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
    // Public homepage = industrial / B2B ops (universal-dynamic.com/)
    path: '/',
    element: <DemoPage />,
  },
  {
    element: <Layout />,
    children: [
      {
        path: 'websites',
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
        path: 'guides/google-workspace-for-startups',
        element: <GoogleWorkspaceStartupsPage />,
      },
      {
        path: 'thank-you',
        element: <ThankYouPage />,
      },
      {
        path: '404',
        element: <NotFoundPage />,
      },
      {
        path: '*',
        element: <NotFoundPage />,
      },
    ],
  },
];
