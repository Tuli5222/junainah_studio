import { useEffect, useState } from 'react';
import { Footer } from './components/layout/Footer';
import { TopBar } from './components/layout/TopBar';
import { PullCord } from './components/ui/PullCord';
import type { PageRoute } from './data/studioContent';
import { initAnalytics, trackPageView, updateDocumentSeo } from './lib/analytics';
import { AllWorkPage } from './pages/AllWorkPage';
import { CaseStudyPage } from './pages/CaseStudyPage';
import { ContactPage } from './pages/ContactPage';
import { DesignPage } from './pages/DesignPage';
import { DevelopmentPage } from './pages/DevelopmentPage';
import { HomePage } from './pages/HomePage';
import { MyStoryPage } from './pages/MyStoryPage';
import { NotePage } from './pages/NotePage';
import { NotFoundPage } from './pages/NotFoundPage';
import { PoemPage } from './pages/PoemPage';
import { ShopPage } from './pages/ShopPage';
import { WritingPage } from './pages/WritingPage';

function normalizePath(pathname: string): PageRoute {
  if (!pathname || pathname === '/index.html') return '/';
  return pathname as PageRoute;
}

function getInitialRoute(): PageRoute {
  return normalizePath(window.location.pathname);
}

export default function App() {
  const [route, setRoute] = useState<PageRoute>(getInitialRoute);

  useEffect(() => {
    initAnalytics();
  }, []);

  useEffect(() => {
    updateDocumentSeo(route);
    trackPageView(route);
  }, [route]);

  useEffect(() => {
    const onPopState = () => {
      setRoute(normalizePath(window.location.pathname));
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = (nextRoute: PageRoute) => {
    if (nextRoute === route) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    try {
      window.history.pushState({}, '', nextRoute);
    } catch {
      // Ignore history restriction in sandboxed frames
    }
    setRoute(nextRoute);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const renderPage = () => {
    if (route === '/') return <HomePage onNavigate={navigate} />;
    if (route === '/development') return <DevelopmentPage onNavigate={navigate} />;
    if (route === '/design') return <DesignPage onNavigate={navigate} />;
    if (route === '/writing') return <WritingPage onNavigate={navigate} />;
    if (route === '/shop') return <ShopPage onNavigate={navigate} />;
    if (route === '/my-story') return <MyStoryPage onNavigate={navigate} />;
    if (route === '/all-work') return <AllWorkPage onNavigate={navigate} />;
    if (route === '/contact') return <ContactPage />;

    if (route.startsWith('/work/')) {
      const slug = route.replace('/work/', '');
      return <CaseStudyPage slug={slug} onNavigate={navigate} />;
    }
    if (route.startsWith('/writing/')) {
      const slug = route.replace('/writing/', '');
      return <PoemPage slug={slug} onNavigate={navigate} />;
    }
    if (route.startsWith('/notes/')) {
      const slug = route.replace('/notes/', '');
      return <NotePage slug={slug} onNavigate={navigate} />;
    }

    return <NotFoundPage onNavigate={navigate} />;
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F1E7] text-[#1E2A24] relative">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-full focus:bg-[#1E2A24] focus:text-[#F6F1E7]"
      >
        Skip to content
      </a>

      <TopBar currentRoute={route} onNavigate={navigate} />
      <PullCord />

      <main id="main-content" className="flex-1">
        {renderPage()}
      </main>

      <Footer onNavigate={navigate} />
    </div>
  );
}
