import type { PortfolioDetailItem } from '../data/portfolioItems';

interface DetailPageProps {
  item: PortfolioDetailItem;
}

export default function DetailPage({ item }: DetailPageProps) {
  const backHash = item.type === 'experience' ? '#experience' : '#projects';
  const sectionLabel = item.type === 'experience' ? 'Experience' : 'Projects';
  const routePrefix = item.type === 'experience' ? '~/experience/' : '~/project/';

  return (
    <main className="flex-1 w-full bg-white">
      {/* Header band matching your homepage blueprint-grid aesthetic */}
      <header className="w-full border-b border-slate-200 blueprint-grid">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <a
            href={backHash}
            className="inline-flex items-center gap-2 text-xs font-mono text-slate-600 hover:text-slate-950 border border-slate-200 hover:border-slate-400 bg-white px-3 py-1.5 transition-colors mb-8"
          >
            <span>←</span>
            <span>Back to ~/{sectionLabel}</span>
          </a>

          <div className="font-mono text-xs text-slate-400 mb-2">
            {routePrefix}
            {item.slug}
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B192C] leading-tight">
            {item.title}
          </h1>

          <p className="text-base sm:text-lg text-slate-600 leading-relaxed mt-3 max-w-2xl">
            {item.hook}
          </p>

          <div className="flex flex-wrap items-center justify-between gap-4 mt-6 pt-6 border-t border-slate-200/80">
            <div className="flex flex-wrap gap-1.5">
              {item.tags.map((tag) => (
                <span
                  key={tag}
                  className="font-mono text-[11px] px-2.5 py-1 bg-white border border-slate-200 text-slate-700"
                >
                  {tag}
                </span>
              ))}
            </div>

            {item.githubUrl && (
              <a
                href={item.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-white bg-[#0B192C] hover:bg-slate-800 px-3.5 py-1.5 transition-colors"
              >
                <span>View on GitHub</span>
                <span aria-hidden="true">↗</span>
              </a>
            )}
          </div>
        </div>
      </header>

      {/* Single-column case study body matching your ~/ section headings */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-14">
        {item.imageUrl && (
          <figure className="border border-slate-200 bg-[#FBFBFC] p-2">
            <img
              src={item.imageUrl}
              alt={`${item.title} preview`}
              className="w-full h-auto block border border-slate-200"
            />
          </figure>
        )}

        {/* Problem */}
        <section>
          <h2 className="text-xl font-bold text-slate-900 tracking-tight flex items-baseline gap-1.5 pb-3 border-b border-slate-200 mb-5">
            <span className="font-mono text-slate-400 font-normal text-sm select-none">~/</span>
            Problem
          </h2>
          <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
            {item.problem}
          </p>
          {item.stakeholderNote && (
            <div className="mt-4 pl-4 border-l-2 border-slate-300">
              <p className="text-sm text-slate-600 leading-relaxed">
                {item.stakeholderNote}
              </p>
            </div>
          )}
        </section>

        {/* Build */}
        <section>
          <h2 className="text-xl font-bold text-slate-900 tracking-tight flex items-baseline gap-1.5 pb-3 border-b border-slate-200 mb-5">
            <span className="font-mono text-slate-400 font-normal text-sm select-none">~/</span>
            Build
          </h2>
          <p className="text-sm sm:text-base text-slate-700 leading-relaxed mb-6">
            {item.solution}
          </p>

          <div className="p-4 border border-slate-200 bg-[#FBFBFC] mb-6 overflow-x-auto">
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-slate-800">
              {item.architectureFlow.map((step, idx) => (
                <span key={step} className="inline-flex items-center gap-2">
                  <span className="border border-slate-300 bg-white px-2.5 py-1">
                    {step}
                  </span>
                  {idx < item.architectureFlow.length - 1 && (
                    <span className="text-slate-400" aria-hidden="true">
                      →
                    </span>
                  )}
                </span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 border-t border-l border-slate-200">
            {item.highlights.map((highlight, idx) => (
              <div
                key={idx}
                className="p-5 border-r border-b border-slate-200 bg-white"
              >
                <div className="font-mono text-[11px] text-slate-400 mb-2">
                  [0{idx + 1}]
                </div>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {highlight}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Decisions */}
        <section>
          <h2 className="text-xl font-bold text-slate-900 tracking-tight flex items-baseline gap-1.5 pb-3 border-b border-slate-200 mb-5">
            <span className="font-mono text-slate-400 font-normal text-sm select-none">~/</span>
            Decisions
          </h2>
          <div className="divide-y divide-slate-200 border border-slate-200 bg-[#FBFBFC]">
            {item.decisions.map((d, idx) => (
              <div key={idx} className="p-5">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-2">
                  <h3 className="text-sm font-bold text-[#0B192C]">{d.choice}</h3>
                  <span className="font-mono text-[11px] text-slate-500">
                    vs. {d.alternative}
                  </span>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {d.rationale}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Challenges */}
        <section>
          <h2 className="text-xl font-bold text-slate-900 tracking-tight flex items-baseline gap-1.5 pb-3 border-b border-slate-200 mb-5">
            <span className="font-mono text-slate-400 font-normal text-sm select-none">~/</span>
            Challenges
          </h2>
          <div className="space-y-4">
            {item.challenges.map((challenge, idx) => (
              <p
                key={idx}
                className="pl-4 border-l-2 border-[#0B192C] text-sm sm:text-base text-slate-700 leading-relaxed"
              >
                {challenge}
              </p>
            ))}
          </div>
        </section>

        {/* Next */}
        <section>
          <h2 className="text-xl font-bold text-slate-900 tracking-tight flex items-baseline gap-1.5 pb-3 border-b border-slate-200 mb-5">
            <span className="font-mono text-slate-400 font-normal text-sm select-none">~/</span>
            Next
          </h2>
          <div className="space-y-5">
            {item.next.map((n, idx) => (
              <div key={idx} className="flex items-start gap-3">
                <span className="font-mono text-xs text-slate-400 mt-1">→</span>
                <div>
                  <h3 className="text-sm font-bold text-[#0B192C]">{n.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed mt-0.5">
                    {n.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
