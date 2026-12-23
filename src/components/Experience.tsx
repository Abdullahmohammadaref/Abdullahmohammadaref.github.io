import { EXPERIENCES } from '../data/portfolioItems';

export default function Experience() {
  return (
    <section id="experience" className="w-full py-16 border-b border-slate-200 blueprint-grid-alt relative overflow-hidden">
      {/* Constellation 3: Experience (Right Extended Bridge) */}
      <svg className="z-0 absolute right-2 top-8 w-96 h-80 pointer-events-none select-none opacity-40 hidden md:block" viewBox="0 0 380 320" fill="none">
        <line x1="160" y1="60" x2="250" y2="40" stroke="#334155" strokeWidth="1.2" strokeOpacity="0.55"/>
        <line x1="250" y1="40" x2="335" y2="110" stroke="#334155" strokeWidth="1.2" strokeOpacity="0.55"/>
        <line x1="335" y1="110" x2="285" y2="195" stroke="#334155" strokeWidth="1.2" strokeOpacity="0.55"/>
        <line x1="285" y1="195" x2="185" y2="175" stroke="#334155" strokeWidth="1.2" strokeOpacity="0.55"/>
        <line x1="185" y1="175" x2="160" y2="60" stroke="#334155" strokeWidth="1.2" strokeOpacity="0.55"/>
        <line x1="250" y1="40" x2="285" y2="195" stroke="#334155" strokeWidth="1.2" strokeOpacity="0.55"/>
        <line x1="285" y1="195" x2="350" y2="265" stroke="#334155" strokeWidth="1.2" strokeOpacity="0.55"/>
        <circle cx="160" cy="60" r="2.2" fill="#64748B"/>
        <circle cx="250" cy="40" r="3.0" fill="#1E293B"/>
        <circle cx="335" cy="110" r="3.5" fill="#0B192C"/>
        <circle cx="285" cy="195" r="2.8" fill="#1E293B"/>
        <circle cx="185" cy="175" r="2.2" fill="#475569"/>
        <circle cx="350" cy="265" r="2.5" fill="#64748B"/>
      </svg>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title on Top */}
        <h2 className="text-2xl font-bold text-slate-900 tracking-tight flex items-baseline gap-1.5 mb-8">
          <span className="font-mono text-slate-400 font-normal text-base select-none">~/</span>Experience
        </h2>

        <div className="space-y-5">
          {EXPERIENCES.map((exp) => (
            <a
              key={exp.slug}
              href={`#/experience/${exp.slug}`}
              className="reveal-item flex flex-col md:flex-row border border-slate-200 bg-white overflow-hidden shadow-sm hover:border-slate-400 hover:-translate-y-1 hover:shadow-md transition-all duration-200 group cursor-pointer"
            >
              {/* Image Placeholder on Left */}
              <div className="w-full md:w-72 h-44 md:h-auto shrink-0 border-b md:border-b-0 md:border-r border-slate-200 bg-[#F8F9FA] flex items-center justify-center overflow-hidden">
                {exp.imageUrl ? (
                  <img
                    src={exp.imageUrl}
                    alt={exp.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <span className="font-mono text-[11px] text-slate-400">Image placeholder</span>
                )}
              </div>

              <div className="p-6 flex flex-col justify-center flex-1">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-1">
                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-[#0B192C] transition-colors">
                    {exp.title}
                  </h3>
                  <span className="font-mono text-xs text-slate-500">{exp.date}</span>
                </div>
                <div className="text-xs font-mono text-slate-500 mb-3">
                  {exp.location}
                </div>

                <p className="text-sm text-slate-600 leading-relaxed mb-4">
                  {exp.hook}
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {exp.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono text-[11px] px-2 py-0.5 bg-[#FBFBFC] border border-slate-200 text-slate-700"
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
    </section>
  );
}
