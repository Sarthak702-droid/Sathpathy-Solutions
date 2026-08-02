import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { BackgroundCanvas } from './components/common/BackgroundCanvas';
import { LetsTalkModal } from './components/common/LetsTalkModal';
import { ResourceUnlockModal } from './components/common/ResourceUnlockModal';
import { LenisProvider } from './components/common/LenisProvider';
import { SplashOverlay } from './components/common/SplashOverlay';
import { ScrollProgressIndicator } from './components/common/ScrollProgressIndicator';

import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { BlogPage } from './pages/BlogPage';
import { BlogPostPage } from './pages/BlogPostPage';
import { ArticlesPage } from './pages/ArticlesPage';
import { ArticleDetailPage } from './pages/ArticleDetailPage';
import { ContactPage } from './pages/ContactPage';
import type { ResourceItem } from './types';

// Scroll to top helper component on route changes
const ScrollToTop: React.FC = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const element = document.getElementById(hash.replace('#', ''));
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
};

export const AppContent: React.FC = () => {
  const [isLetsTalkOpen, setIsLetsTalkOpen] = useState(false);
  const [activeResource, setActiveResource] = useState<ResourceItem | null>(null);
  const [showSplash, setShowSplash] = useState(() => {
    try {
      return !sessionStorage.getItem('satpathy-splash-seen');
    } catch {
      return false;
    }
  });

  return (
    <LenisProvider>
      <div className="min-h-screen flex flex-col relative bg-[#0D0E12] text-[#F8FAFC]">
        {/* Cinematic Splash Overlay */}
        {showSplash && (
          <SplashOverlay
            onComplete={() => {
              try {
                sessionStorage.setItem('satpathy-splash-seen', 'true');
              } catch { /* ignore storage errors */ }
              setShowSplash(false);
            }}
          />
        )}

        <ScrollToTop />
        <ScrollProgressIndicator />
        <BackgroundCanvas />

        {/* Global Navbar */}
        <Navbar
          onOpenLetsTalk={() => setIsLetsTalkOpen(true)}
          onLogoClick={() => setShowSplash(true)}
        />

        {/* Main Routed Area */}
        <main id="main-content" className="flex-1 relative z-10">
          <Routes>
            <Route
              path="/"
              element={
                <HomePage
                  onOpenLetsTalk={() => setIsLetsTalkOpen(true)}
                  onOpenResource={(res) => setActiveResource(res)}
                />
              }
            />
            <Route
              path="/about"
              element={<AboutPage onOpenLetsTalk={() => setIsLetsTalkOpen(true)} />}
            />
            <Route
              path="/projects"
              element={<ProjectsPage onOpenLetsTalk={() => setIsLetsTalkOpen(true)} />}
            />
            <Route
              path="/projects/:slug"
              element={<ProjectDetailPage onOpenLetsTalk={() => setIsLetsTalkOpen(true)} />}
            />
            <Route path="/blog" element={<BlogPage />} />
            <Route
              path="/blog/:slug"
              element={<BlogPostPage onOpenLetsTalk={() => setIsLetsTalkOpen(true)} />}
            />
            <Route
              path="/articles"
              element={<ArticlesPage onOpenResource={(res) => setActiveResource(res)} />}
            />
            <Route
              path="/articles/:slug"
              element={<ArticleDetailPage onOpenResource={(res) => setActiveResource(res)} />}
            />
            <Route
              path="/contact"
              element={<ContactPage onOpenLetsTalk={() => setIsLetsTalkOpen(true)} />}
            />
            {/* Catch-all 404 Route */}
            <Route
              path="*"
              element={
                <div className="pt-32 pb-20 text-center space-y-4 max-w-md mx-auto">
                  <h1 className="text-3xl font-bold font-heading text-white">404 — Route Not Found</h1>
                  <p className="text-xs text-slate-400">The requested page slug does not exist on Satpathy Solutions.</p>
                </div>
              }
            />
          </Routes>
        </main>

        {/* Global Footer */}
        <Footer onOpenLetsTalk={() => setIsLetsTalkOpen(true)} />

        {/* Global Modals */}
        <LetsTalkModal
          isOpen={isLetsTalkOpen}
          onClose={() => setIsLetsTalkOpen(false)}
        />

        <ResourceUnlockModal
          resource={activeResource}
          isOpen={activeResource !== null}
          onClose={() => setActiveResource(null)}
        />
      </div>
    </LenisProvider>
  );
};

export function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
