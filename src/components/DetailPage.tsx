import type { PortfolioDetailItem } from '../data/portfolioItems';

interface DetailPageProps {
  item: PortfolioDetailItem;
}

export default function DetailPage({ item }: DetailPageProps) {
  const backHash = item.type === 'experience' ? '#experience' : '#projects';
  const sectionLabel = item.type === 'experience' ? 'Experience' : 'Projects';

  return (
    <main className="flex-1 w-full py-12 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <a
          href={backHash}
          className="inline-flex items-center gap-2 text-xs font-mono text-slate-600 hover:text-slate-950 border border-slate-200 hover:border-slate-400 bg-[#FBFBFC] px-3 py-1.5 transition-colors mb-8"
        >
          <span>←</span>
          <span>Back to ~/{sectionLabel}</span>
        </a>

        <div className="border-b border-slate-200 pb-6 mb-6">
          <div className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-2">
            ~/{sectionLabel} / {item.slug}
          </div>
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B192C] tracking-tight">
              {item.title}
            </h1>
            {item.date && (
              <span className="font-mono text-xs text-slate-500 shrink-0">{item.date}</span>
            )}
          </div>
          {item.location && (
            <div className="text-xs font-mono text-slate-500 mt-1">{item.location}</div>
          )}
          <p className="text-sm sm:text-base text-slate-700 leading-relaxed mt-4">
            {item.hook}
          </p>

          <div className="flex flex-wrap gap-1.5 mt-4">
            {item.tags.map((tag) => (
              <span
                key={tag}
                className="font-mono text-xs px-2 py-0.5 bg-[#FBFBFC] border border-slate-200 text-slate-700"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Placeholder for future screenshots / media gallery */}
        <div className="w-full h-56 sm:h-72 border border-dashed border-slate-300 bg-[#F8F9FA] flex items-center justify-center mb-8">
          {item.imageUrl ? (
            <img
              src={item.imageUrl}
              alt={item.title}
              className="w-full h-full object-cover"
            />
          ) : (
            <span className="font-mono text-xs text-slate-400">
              Image / media gallery placeholder
            </span>
          )}
        </div>

        {/* Full details moved from card */}
        <div className="border border-slate-200 bg-[#FBFBFC] p-6 sm:p-8 mb-8">
          <h2 className="font-mono text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">
            Key Details & Highlights
          </h2>
          <ul className="space-y-3 text-sm text-slate-700 leading-relaxed">
            {item.bullets.map((bullet, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <span className="text-slate-400 mt-0.5 select-none">•</span>
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        </div>

        <a
          href={item.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-white bg-[#0B192C] hover:bg-slate-800 px-4 py-2 transition-colors"
        >
          <span>View Source on GitHub</span>
          <span>↗</span>
        </a>
      </div>
    </main>
  );
}
