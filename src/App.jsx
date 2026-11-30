// App.jsx – Root application with routing, GSAP ScrollTrigger hygiene & ResizeObserver sync
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect, useLayoutEffect, useRef, Suspense, lazy } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from './components/navigation/Navbar';
import Footer from './components/layout/Footer';

gsap.registerPlugin(ScrollTrigger);
gsap.ticker.lagSmoothing(0);
ScrollTrigger.config({ ignoreMobileResize: true });

const Home = lazy(() => import('./pages/Home/Home'));
const About = lazy(() => import('./pages/About/About'));
const Treatments = lazy(() => import('./pages/Treatments/Treatments'));
const Media = lazy(() => import('./pages/Media/Media'));
const Blog = lazy(() => import('./pages/Blog/Blog'));
const BlogDetail = lazy(() => import('./pages/Blog/BlogDetail'));
const Contact = lazy(() => import('./pages/Contact/Contact'));

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useLayoutEffect(() => {
    if (typeof window !== 'undefined' && 'scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    if (hash) return undefined;

    window.scrollTo(0, 0);
    const rafId = window.requestAnimationFrame(() => {
      window.scrollTo(0, 0);
      ScrollTrigger.refresh();
    });

    return () => window.cancelAnimationFrame(rafId);
  }, [pathname, hash]);

  return null;
}

function PageLoader() {
  return (
    <div
      style={{
        minHeight: '72vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#F6F9FC',
        flexDirection: 'column',
        gap: '1rem',
        paddingTop: 'var(--header-height)',
      }}
    >
      <svg width="44" height="44" viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <rect width="64" height="64" rx="16" fill="#005B94" fillOpacity="0.1" />
        <path
          d="M12 34h10l5-12 7 22 6-15 4 5h8"
          stroke="#005B94"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span style={{ fontSize: '0.88rem', color: '#5A738C', fontWeight: 500 }}>
        Loading clinical section…
      </span>
    </div>
  );
}

function AppContent() {
  const mainRef = useRef(null);

  useEffect(() => {
    const el = mainRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return undefined;

    let debounceId = null;
    const ro = new ResizeObserver(() => {
      if (debounceId) window.clearTimeout(debounceId);
      debounceId = window.setTimeout(() => {
        ScrollTrigger.refresh();
      }, 180);
    });
    ro.observe(el);

    return () => {
      if (debounceId) window.clearTimeout(debounceId);
      ro.disconnect();
    };
  }, []);

  return (
    <>
      <ScrollToTop />
      <Navbar />
      <main ref={mainRef} style={{ paddingTop: 'var(--header-height)' }}>
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/treatments" element={<Treatments />} />
            <Route path="/media" element={<Media />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:slug" element={<BlogDetail />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}
