import { PROJECTS } from '../data/portfolioItems';

export default function Projects() {
  const featured = PROJECTS.filter((p) => p.featured);
  const archive = PROJECTS.filter((p) => !p.featured);

  return (
    <section id="projects" className="w-full py-16 border-b border-slate-200 blueprint-grid relative overflow-hidden">
      {/* Constellation 4: Technical Projects (Top Left Floating Facet) */}
      <svg className="z-0 absolute left-0 top-6 w-84 h-72 pointer-events-none select-none opacity-35 hidden md:block" viewBox="0 0 340 280" fill="none">
        <line x1="40" y1="80" x2="115" y2="40" stroke="#334155" strokeWidth="1.2" strokeOpacity="0.55"/>
        <line x1="115" y1="40" x2="190" y2="105" stroke="#334155" strokeWidth="1.2" strokeOpacity="0.55"/>
        <line x1="190" y1="105" x2="140" y2="190" stroke="#334155" strokeWidth="1.2" strokeOpacity="0.55"/>
        <line x1="140" y1="190" x2="50" y2="160" stroke="#334155" strokeWidth="1.2" strokeOpacity="0.55"/>
        <line x1="50" y1="160" x2="40" y2="80" stroke="#334155" strokeWidth="1.2" strokeOpacity="0.55"/>
        <line x1="115" y1="40" x2="140" y2="190" stroke="#334155" strokeWidth="1.2" strokeOpacity="0.55"/>
        <line x1="190" y1="105" x2="270" y2="160" stroke="#334155" strokeWidth="1.2" strokeOpacity="0.55"/>
        <circle cx="40" cy="80" r="2.0" fill="#64748B"/>
        <circle cx="115" cy="40" r="3.2" fill="#0B192C"/>
        <circle cx="190" cy="105" r="2.8" fill="#1E293B"/>
        <circle cx="140" cy="190" r="2.6" fill="#334155"/>
        <circle cx="50" cy="160" r="2.2" fill="#475569"/>
        <circle cx="270" cy="160" r="2.4" fill="#64748B"/>
      </svg>

      {/* Constellation 5: Projects Archive (Right Triangulated Cluster) */}
      <svg className="absolute -right-4 bottom-16 w-88 h-76 pointer-events-none select-none opacity-38 hidden lg:block z-0" viewBox="0 0 350 300" fill="none">
        <line x1="240" y1="35" x2="315" y2="90" stroke="#334155" strokeWidth="1.2" strokeOpacity="0.55"/>
        <line x1="315" y1="90" x2="270" y2="175" stroke="#334155" strokeWidth="1.2" strokeOpacity="0.55"/>
        <line x1="270" y1="175" x2="175" y2="135" stroke="#334155" strokeWidth="1.2" strokeOpacity="0.55"/>
        <line x1="175" y1="135" x2="240" y2="35" stroke="#334155" strokeWidth="1.2" strokeOpacity="0.55"/>
        <line x1="270" y1="175" x2="300" y2="250" stroke="#334155" strokeWidth="1.2" strokeOpacity="0.55"/>
        <line x1="175" y1="135" x2="120" y2="215" stroke="#334155" strokeWidth="1.2" strokeOpacity="0.55"/>
        <line x1="120" y1="215" x2="220" y2="260" stroke="#334155" strokeWidth="1.2" strokeOpacity="0.55"/>
        <line x1="220" y1="260" x2="300" y2="250" stroke="#334155" strokeWidth="1.2" strokeOpacity="0.55"/>
        <circle cx="240" cy="35" r="2.4" fill="#1E293B"/>
        <circle cx="315" cy="90" r="3.4" fill="#0B192C"/>
        <circle cx="270" cy="175" r="2.8" fill="#1E293B"/>
        <circle cx="175" cy="135" r="2.2" fill="#475569"/>
        <circle cx="300" cy="250" r="2.6" fill="#475569"/>
        <circle cx="120" cy="215" r="1.9" fill="#64748B"/>
        <circle cx="220" cy="260" r="2.8" fill="#1E293B"/>
      </svg>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title on Top */}
        <h2 className="text-2xl font-bold text-slate-900 tracking-tight flex items-baseline gap-1.5 mb-8">
          <span className="font-mono text-slate-400 font-normal text-base select-none">~/</span>Projects
        </h2>

        {/* Featured Projects: 3 per row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-14">
          {featured.map((project) => (
            <a
              key={project.slug}
              href={`#/project/${project.slug}`}
              className="reveal-item flex flex-col border border-slate-200 bg-[#FBFBFC] overflow-hidden hover:border-slate-400 hover:-translate-y-1 hover:shadow-md transition-all duration-200 group cursor-pointer"
            >
              {/* Small Image Placeholder */}
              <div className="w-full h-36 border-b border-slate-200 bg-white flex items-center justify-center overflow-hidden">
                {project.imageUrl ? (
                  <img
                    src={project.imageUrl}
                    alt={project.title}
                    className="w-full h-full object-cover"
                    style={{ objectPosition: project.slug === 'cars-resale-value-prediction' ? 'center top' : undefined }}
                  />
                ) : (
                  <span className="font-mono text-[11px] text-slate-400">Image placeholder</span>
                )}
              </div>

              <div className="p-5 flex flex-col flex-1">
                <h3 className="text-base font-bold text-slate-900 group-hover:text-[#0B192C] transition-colors mb-2 leading-snug">
                  {project.title}
                </h3>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4 flex-1">
                  {project.hook}
                </p>

                <div className="flex flex-wrap gap-1">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono text-[11px] px-2 py-0.5 bg-white border border-slate-200 text-slate-700"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </a>
          ))}
        </div>

        {/* More Projects Archive: 4 per row */}
        <div className="border-t border-slate-200 pt-10">
          <div className="mb-6">
            <h3 className="text-lg font-bold text-slate-900 flex items-baseline gap-2">
              <span className="font-mono text-slate-400 font-normal text-sm select-none">~/</span>More Projects
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4" id="archiveGrid">
            {archive.map((project, idx) => (
              <a
                key={project.slug}
                href={`#/project/${project.slug}`}
                className={`archive-card reveal-item ${idx % 2 === 0 ? 'stagger-1' : 'stagger-2'} flex flex-col border border-slate-200 bg-[#FBFBFC] overflow-hidden hover:border-slate-400 hover:-translate-y-1 hover:shadow-md transition-all duration-200 group cursor-pointer`}
              >
                {/* Small Image Placeholder */}
                <div className="w-full h-28 border-b border-slate-200 bg-white flex items-center justify-center overflow-hidden">
                  {project.imageUrl ? (
                    <img
                      src={project.imageUrl}
                      alt={project.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span className="font-mono text-[10px] text-slate-400">Image placeholder</span>
                  )}
                </div>

                <div className="p-4 flex flex-col flex-1">
                  <h4 className="font-bold text-slate-900 text-sm group-hover:text-[#0B192C] transition-colors mb-1.5 leading-snug">
                    {project.title}
                  </h4>

                  <p className="text-xs text-slate-600 leading-relaxed mb-3 flex-1">
                    {project.hook}
                  </p>

                  <div className="flex flex-wrap gap-1">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-[10px] px-1.5 py-0.5 bg-white border border-slate-200 text-slate-700"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
