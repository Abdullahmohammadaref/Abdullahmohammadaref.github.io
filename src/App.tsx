import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';
import DetailPage from './components/DetailPage';
import { findItemByRoute } from './data/portfolioItems';

export default function App() {
  const [hash, setHash] = useState(() => window.location.hash);

  useEffect(() => {
    const onHashChange = () => {
      const nextHash = window.location.hash;
      setHash(nextHash);
      if (nextHash.startsWith('#/project/') || nextHash.startsWith('#/experience/')) {
        window.scrollTo({ top: 0, behavior: 'auto' });
      } else if (nextHash.startsWith('#') && nextHash.length > 1) {
        requestAnimationFrame(() => {
          const el = document.getElementById(nextHash.slice(1));
          if (el) el.scrollIntoView({ behavior: 'auto' });
        });
      }
    };

    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const detailItem = findItemByRoute(hash);

  useEffect(() => {
    if (detailItem) return;

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      {
        rootMargin: '0px 0px -40px 0px',
        threshold: 0.05,
      }
    );

    document.querySelectorAll('.reveal-item').forEach((el) => {
      revealObserver.observe(el);
    });

    return () => revealObserver.disconnect();
  }, [detailItem]);

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-800 antialiased selection:bg-slate-900 selection:text-white">
      <Navbar />
      {detailItem ? (
        <DetailPage item={detailItem} />
      ) : (
        <>
          <Hero />
          <About />
          <Experience />
          <Projects />
          <Skills />
          <Education />
          <Contact />
        </>
      )}
      <Footer />
    </div>
  );
}
