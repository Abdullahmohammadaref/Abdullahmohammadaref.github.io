import { useEffect, useState } from 'react';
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
import { CASE_STUDIES } from './data/caseStudies';

function getActiveSlug(): string | null {
  const hash = window.location.hash;
  let raw: string | null = null;
  if (hash.startsWith('#/project/')) {
    raw = hash.slice('#/project/'.length).split(/[?#]/, 1)[0].replace(/\/$/, '') || null;
  } else if (hash.startsWith('#/experience/')) {
    raw = hash.slice('#/experience/'.length).split(/[?#]/, 1)[0].replace(/\/$/, '') || null;
  }
  if (!raw) return null;
  return raw;
}

export default function App() {
  const [activeSlug, setActiveSlug] = useState<string | null>(() => getActiveSlug());

  useEffect(() => {
    const onHashChange = () => setActiveSlug(getActiveSlug());
    window.addEventListener('hashchange', onHashChange);
    window.addEventListener('popstate', onHashChange);
    return () => {
      window.removeEventListener('hashchange', onHashChange);
      window.removeEventListener('popstate', onHashChange);
    };
  }, []);

  useEffect(() => {
    if (activeSlug && CASE_STUDIES[activeSlug]) return;

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -40px 0px', threshold: 0.05 }
    );

    document.querySelectorAll('.reveal-item').forEach((el) => {
      revealObserver.observe(el);
    });

    const hash = window.location.hash;
    if (hash && !hash.startsWith('#/')) {
      const target = document.getElementById(hash.slice(1));
      if (target) target.scrollIntoView();
    }

    return () => revealObserver.disconnect();
  }, [activeSlug]);

  const activeItem = activeSlug ? CASE_STUDIES[activeSlug] : undefined;
  if (activeItem) {
    return <DetailPage item={activeItem} />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-800 antialiased selection:bg-slate-900 selection:text-white">
      <Navbar />
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Skills />
      <Education />
      <Contact />
      <Footer />
    </div>
  );
}
