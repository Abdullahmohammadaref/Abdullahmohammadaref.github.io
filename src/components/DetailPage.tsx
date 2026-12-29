import { useEffect, useState, type MouseEvent } from 'react';
import type { CaseStudyItem } from '../types/caseStudy';
import { CaseStudyDiagram, CaseStudyEvalWidget } from './CaseStudyDiagrams';

const DETAIL_SECTIONS = [
  { id: 'problem', label: 'Problem' },
  { id: 'build', label: 'Build' },
  { id: 'decisions', label: 'Decisions' },
  { id: 'challenges', label: 'Challenges' },
  { id: 'next', label: 'Next' },
];

interface DetailPageProps {
  item: CaseStudyItem;
}

export default function DetailPage({ item }: DetailPageProps) {
  const [contentsOpen, setContentsOpen] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    document.title = `${item.title} | Abdullah Mohammad Aref`;
    return () => {
      document.title = 'Abdullah Mohammad Aref';
    };
  }, [item.title]);

  useEffect(() => {
    const scrollToSection = () => {
      const query = window.location.hash.split('?')[1] ?? '';
      const sectionId = new URLSearchParams(query).get('section');
      if (sectionId) {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };

    scrollToSection();
    window.addEventListener('hashchange', scrollToSection);
    window.addEventListener('popstate', scrollToSection);
    return () => {
      window.removeEventListener('hashchange', scrollToSection);
      window.removeEventListener('popstate', scrollToSection);
    };
  }, [item.slug]);

  const sectionHref = (sectionId: string) =>
    `#/${item.section === 'experience' ? 'experience' : 'project'}/${item.slug}?section=${sectionId}`;

  const navigateToSection = (event: MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    const section = document.getElementById(sectionId);
    if (!section) return;

    event.preventDefault();
    window.history.pushState(null, '', sectionHref(sectionId));
    section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setContentsOpen(false);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-800 antialiased selection:bg-slate-900 selection:text-white">
      {/* Top Navbar */}
      <nav className="sticky top-0 z-50 w-full bg-white/90 backdrop-blur-md border-b border-slate-200/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <a href="#hero" className="flex items-center gap-2 group">
            <span className="w-2.5 h-2.5 rounded-full bg-slate-900 group-hover:scale-125 transition-transform" />
            <span className="font-bold text-slate-900 tracking-tight text-sm sm:text-base">
              Abdullah Mohammad Aref
            </span>
            <span className="font-mono text-xs text-slate-400 hidden md:inline">~/portfolio</span>
          </a>

          <a
            href={item.backHash}
            className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-slate-700 hover:text-slate-950 border border-slate-200 hover:border-slate-400 bg-white px-3 py-1.5 transition-colors"
          >
            <span aria-hidden="true">&larr;</span>
            <span>{item.backLabel}</span>
          </a>
        </div>
      </nav>

      <div className="sticky top-16 z-40 w-full border-b border-slate-200 bg-white/95 backdrop-blur-md">
        <div className="relative mx-auto flex h-11 max-w-6xl items-center px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            aria-expanded={contentsOpen}
            aria-controls="detail-page-contents-mobile"
            onClick={() => setContentsOpen((open) => !open)}
            className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold text-slate-700 hover:text-slate-950 md:hidden"
          >
            <span>On this page</span>
            <svg
              className={`h-3 w-3 transition-transform ${contentsOpen ? 'rotate-180' : ''}`}
              viewBox="0 0 12 12"
              fill="none"
              aria-hidden="true"
            >
              <path d="m2 4 4 4 4-4" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </button>

          <nav aria-label="Page contents" className="hidden items-center gap-1 md:flex">
            {DETAIL_SECTIONS.map((section) => (
              <a
                key={section.id}
                href={sectionHref(section.id)}
                onClick={(event) => navigateToSection(event, section.id)}
                className="border-b-2 border-transparent px-3 py-3 font-mono text-[10px] uppercase tracking-wider text-slate-500 transition-colors hover:border-slate-900 hover:text-slate-900"
              >
                {section.label}
              </a>
            ))}
          </nav>

          {contentsOpen && (
            <nav
              id="detail-page-contents-mobile"
              aria-label="Page contents"
              className="absolute left-4 right-4 top-full grid grid-cols-2 border border-slate-200 bg-white p-2 shadow-lg sm:left-6 sm:right-6 md:hidden"
            >
              {DETAIL_SECTIONS.map((section) => (
                <a
                  key={section.id}
                  href={sectionHref(section.id)}
                  onClick={(event) => navigateToSection(event, section.id)}
                  className="border-b border-slate-100 px-3 py-3 font-mono text-xs text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-950"
                >
                  {section.label}
                </a>
              ))}
            </nav>
          )}
        </div>
      </div>

      {/* Hero Band */}
      <header className="w-full py-12 sm:py-16 border-b border-slate-200 hero-blueprint-grid">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-8">
            <div className="max-w-3xl">
              <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-slate-500 mb-3">
                ~/ {item.breadcrumbParent} / <span className="text-slate-900 font-medium">{item.slug}</span>
                {item.statusLabel && (
                  <span className="px-2 py-1 text-[10px] font-bold tracking-wider text-white bg-[#0F172A]">
                    {item.statusLabel}
                  </span>
                )}
              </div>
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B192C]">
                {item.title}
              </h1>
              <p className="mt-4 text-base text-slate-700 leading-relaxed max-w-2xl">
                {item.hook}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="font-mono text-[11px] px-2.5 py-1 bg-white border border-slate-200 text-slate-700"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Stacked Hero Action Buttons */}
            {(item.demoUrl || item.videoUrl || item.repoUrl || item.secondaryRepoUrl) && (
              <div className="flex flex-col gap-2.5 shrink-0 md:min-w-[200px]">
                {item.demoUrl && (
                  <a
                    href={item.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 text-xs font-mono font-semibold text-[#0F172A] bg-white hover:text-white hover:bg-[#0F172A] border border-[#0F172A] px-4 py-2.5 transition-colors"
                  >
                    <span>{item.demoLabel ?? 'Open Live App'}</span>
                    <span aria-hidden="true">&#8599;</span>
                  </a>
                )}
                {item.videoUrl && (
                  <a
                    href={item.videoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 text-xs font-mono font-semibold text-[#0F172A] bg-white hover:text-white hover:bg-[#0F172A] border border-[#0F172A] px-4 py-2.5 transition-colors"
                  >
                    <span>Watch Demo</span>
                    <span aria-hidden="true">&#8599;</span>
                  </a>
                )}
                {item.repoUrl && (
                  <a
                    href={item.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 text-xs font-mono font-semibold text-[#0F172A] bg-white hover:text-white hover:bg-[#0F172A] border border-[#0F172A] px-4 py-2.5 transition-colors"
                  >
                    <svg className="w-3.5 h-3.5 shrink-0" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                      />
                    </svg>
                    <span>{item.repoLabel ?? 'View Source Code'}</span>
                    <span aria-hidden="true">&#8599;</span>
                  </a>
                )}
                {item.secondaryRepoUrl && (
                  <a
                    href={item.secondaryRepoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 text-xs font-mono font-semibold text-[#0F172A] bg-white hover:text-white hover:bg-[#0F172A] border border-[#0F172A] px-4 py-2.5 transition-colors"
                  >
                    <svg className="w-3.5 h-3.5 shrink-0" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                      />
                    </svg>
                    <span>{item.secondaryRepoLabel ?? 'View Repository'}</span>
                    <span aria-hidden="true">&#8599;</span>
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      </header>

      <main className="flex-1">
        {item.screenshots && item.screenshots.length > 0 && (
          <section aria-label={`${item.title} screenshots`} className="w-full py-10 border-b border-slate-200 blueprint-grid-alt">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className={`grid grid-cols-1 ${item.screenshots.length > 1 ? 'md:grid-cols-2' : ''} gap-4`}>
                {item.screenshots.map((screenshot) => (
                  <figure key={screenshot.src} className="border border-slate-200 bg-white overflow-hidden">
                    <img
                      src={screenshot.src}
                      alt={screenshot.alt}
                      className="w-full max-h-[30rem] object-contain bg-slate-50"
                      loading="lazy"
                    />
                    <figcaption className="px-4 py-3 border-t border-slate-200 font-mono text-xs text-slate-600">
                      {screenshot.caption}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* 01: ~/Problem */}
        <section id="problem" className="w-full scroll-mt-28 py-14 border-b border-slate-200 blueprint-grid">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-slate-900 tracking-tight flex items-baseline gap-1.5 mb-5">
              <span className="font-mono text-slate-400 font-normal text-base select-none">~/</span>Problem
            </h2>
            <div className="max-w-3xl space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed">
              {item.problemParagraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          </div>
        </section>

        {/* 02: ~/Build */}
        <section id="build" className="w-full scroll-mt-28 py-14 border-b border-slate-200 blueprint-grid-alt">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-slate-900 tracking-tight flex items-baseline gap-1.5 mb-5">
              <span className="font-mono text-slate-400 font-normal text-base select-none">~/</span>Build
            </h2>
            <div className="max-w-3xl space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed">
              {item.buildParagraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            {item.diagrams && item.diagrams.length > 0 && (
              <div className="space-y-6 mt-8">
                {item.diagrams.map((d) => (
                  <figure key={d.id} className="border border-slate-200 bg-white p-4 sm:p-5">
                    <div className="font-mono text-xs font-bold uppercase tracking-wider text-slate-900 pb-3 mb-4 border-b border-slate-100">
                      {d.title}
                    </div>
                    <div className="overflow-x-auto">
                      <CaseStudyDiagram id={d.id} />
                    </div>
                    {d.caption && (
                      <figcaption className="mt-3 pt-2.5 border-t border-slate-100 font-mono text-[11px] text-slate-500">
                        {d.caption}
                      </figcaption>
                    )}
                  </figure>
                ))}
              </div>
            )}

            {(!item.screenshots || item.screenshots.length === 0) && item.mediaSlots && item.mediaSlots.length > 0 && (
              <div className={`grid grid-cols-1 ${item.mediaSlots.length > 1 ? 'md:grid-cols-2' : ''} gap-4 mt-8`}>
                {item.mediaSlots.map((slot) => (
                  <div
                    key={slot.label}
                    className="border border-dashed border-slate-300 bg-white p-6 flex flex-col justify-center min-h-[150px]"
                  >
                    <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400 mb-1.5">
                      {slot.label}
                    </span>
                    <div className="text-sm font-bold text-slate-900">{slot.title}</div>
                    <p className="text-xs text-slate-500 mt-1 leading-relaxed">{slot.placeholder}</p>
                  </div>
                ))}
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
              {item.highlights.map((card) => (
                <article key={card.index} className="border border-slate-200 bg-white p-5">
                  <div className="font-mono text-[11px] font-bold text-slate-400 mb-2">{card.index}</div>
                  <h3 className="text-base font-bold text-slate-900 mb-2">{card.title}</h3>
                  <p className="text-sm text-slate-700 leading-relaxed">{card.body}</p>
                </article>
              ))}
            </div>

            {item.codePreview && (
              <div className="border border-slate-200 bg-white mt-8">
                <div className="px-4 py-2.5 border-b border-slate-200 bg-[#F8F9FA] font-mono text-[11px] font-bold uppercase tracking-wider text-slate-600">
                  {item.codePreview.label}
                </div>
                <pre className="p-4 overflow-x-auto text-xs font-mono text-slate-800 leading-relaxed">
                  <code>{item.codePreview.code}</code>
                </pre>
              </div>
            )}
          </div>
        </section>

        {/* 03: ~/Decisions */}
        <section id="decisions" className="w-full scroll-mt-28 py-14 border-b border-slate-200 blueprint-grid">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-slate-900 tracking-tight flex items-baseline gap-1.5 mb-6">
              <span className="font-mono text-slate-400 font-normal text-base select-none">~/</span>Decisions
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {item.decisions.map((d) => (
                <article key={d.title} className="border border-slate-200 bg-[#FBFBFC] p-5 flex flex-col justify-between">
                  <div>
                    <h3 className="text-base font-bold text-slate-900 mb-2">{d.title}</h3>
                    <p className="text-sm text-slate-700 leading-relaxed">{d.body}</p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-slate-200/80 text-xs text-slate-600 leading-relaxed">
                    <strong className="text-slate-900">Trade-off:</strong> {d.tradeoff}
                  </div>
                </article>
              ))}
            </div>

            {item.evalWidget && <CaseStudyEvalWidget id={item.evalWidget} />}
          </div>
        </section>

        {/* 04: ~/Challenges */}
        <section id="challenges" className="w-full scroll-mt-28 py-14 border-b border-slate-200 blueprint-grid-alt">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-slate-900 tracking-tight flex items-baseline gap-1.5 mb-6">
              <span className="font-mono text-slate-400 font-normal text-base select-none">~/</span>Challenges
            </h2>
            <div className="space-y-3">
              {item.challenges.map((row) => (
                <div key={row.title} className="border border-slate-200 bg-white p-5 sm:p-6 flex items-start gap-4 sm:gap-6">
                  <span className="font-mono text-2xl font-black leading-none text-slate-400 shrink-0" aria-hidden="true">*</span>
                  <div>
                    <h3 className="text-base font-bold text-slate-900">{row.title}</h3>
                    <p className="text-sm text-slate-700 leading-relaxed mt-1.5">{row.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 05: ~/Next */}
        <section id="next" className="w-full scroll-mt-28 py-14 border-b border-slate-200 blueprint-grid">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-slate-900 tracking-tight flex items-baseline gap-1.5 mb-6">
              <span className="font-mono text-slate-400 font-normal text-base select-none">~/</span>Next
            </h2>
            <div className="border-t border-slate-200">
              {item.nextSteps.map((row) => (
                <div key={row.title} className="py-5 sm:py-6 flex items-start gap-4 sm:gap-6 border-b border-slate-200">
                  <span className="font-mono text-2xl font-black leading-none text-slate-400 shrink-0" aria-hidden="true">*</span>
                  <div>
                    <h3 className="text-base font-bold text-slate-900">{row.title}</h3>
                    <p className="text-sm text-slate-700 leading-relaxed mt-1.5">{row.body}</p>
                    {row.subpoints && (
                      <ul className="mt-3 ml-6 list-disc space-y-2 text-sm text-slate-700 leading-relaxed">
                        {row.subpoints.map((point) => (
                          <li key={point.label}>
                            <strong className="font-semibold text-slate-900">{point.label}:</strong> {point.body}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="w-full py-8 bg-white text-xs text-slate-500 font-mono">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <span>&copy; {new Date().getFullYear()} Abdullah Mohammad Aref</span>
        </div>
      </footer>
    </div>
  );
}
