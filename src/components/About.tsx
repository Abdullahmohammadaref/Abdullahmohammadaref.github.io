export default function About() {
  return (
    <section id="about" className="w-full py-16 border-b border-slate-200 blueprint-grid relative z-0 overflow-hidden">
      {/* Constellation 1: About Me (Right Diamond Cluster) */}
      <svg className="z-0 absolute right-0 top-6 w-96 h-84 pointer-events-none select-none opacity-40 hidden sm:block" viewBox="0 0 380 340" fill="none">
        <line x1="280" y1="35" x2="345" y2="95" stroke="#334155" strokeWidth="1.2" strokeOpacity="0.55"/>
        <line x1="345" y1="95" x2="295" y2="180" stroke="#334155" strokeWidth="1.2" strokeOpacity="0.55"/>
        <line x1="295" y1="180" x2="205" y2="135" stroke="#334155" strokeWidth="1.2" strokeOpacity="0.55"/>
        <line x1="205" y1="135" x2="280" y2="35" stroke="#334155" strokeWidth="1.2" strokeOpacity="0.55"/>
        <line x1="345" y1="95" x2="365" y2="210" stroke="#334155" strokeWidth="1.2" strokeOpacity="0.55"/>
        <line x1="295" y1="180" x2="365" y2="210" stroke="#334155" strokeWidth="1.2" strokeOpacity="0.55"/>
        <line x1="295" y1="180" x2="235" y2="275" stroke="#334155" strokeWidth="1.2" strokeOpacity="0.55"/>
        <line x1="205" y1="135" x2="140" y2="225" stroke="#334155" strokeWidth="1.2" strokeOpacity="0.55"/>
        <line x1="140" y1="225" x2="235" y2="275" stroke="#334155" strokeWidth="1.2" strokeOpacity="0.55"/>
        <circle cx="280" cy="35" r="2.8" fill="#0F172A"/>
        <circle cx="345" cy="95" r="3.6" fill="#0B192C"/>
        <circle cx="295" cy="180" r="3.0" fill="#1E293B"/>
        <circle cx="205" cy="135" r="2.2" fill="#334155"/>
        <circle cx="365" cy="210" r="2.5" fill="#475569"/>
        <circle cx="235" cy="275" r="2.8" fill="#1E293B"/>
        <circle cx="140" cy="225" r="2.0" fill="#64748B"/>
      </svg>
      {/* Constellation 2: About Me (Bottom Left Anchor Cluster) */}
      <svg className="z-0 absolute -left-6 bottom-2 w-80 h-72 pointer-events-none select-none opacity-35 hidden md:block" viewBox="0 0 320 280" fill="none">
        <line x1="30" y1="190" x2="95" y2="130" stroke="#334155" strokeWidth="1.2" strokeOpacity="0.55"/>
        <line x1="95" y1="130" x2="185" y2="155" stroke="#334155" strokeWidth="1.2" strokeOpacity="0.55"/>
        <line x1="185" y1="155" x2="245" y2="95" stroke="#334155" strokeWidth="1.2" strokeOpacity="0.55"/>
        <line x1="95" y1="130" x2="120" y2="235" stroke="#334155" strokeWidth="1.2" strokeOpacity="0.55"/>
        <line x1="185" y1="155" x2="120" y2="235" stroke="#334155" strokeWidth="1.2" strokeOpacity="0.55"/>
        <line x1="185" y1="155" x2="210" y2="245" stroke="#334155" strokeWidth="1.2" strokeOpacity="0.55"/>
        <circle cx="30" cy="190" r="2.2" fill="#64748B"/>
        <circle cx="95" cy="130" r="3.0" fill="#1E293B"/>
        <circle cx="185" cy="155" r="3.4" fill="#0B192C"/>
        <circle cx="245" cy="95" r="2.4" fill="#334155"/>
        <circle cx="120" cy="235" r="2.6" fill="#1E293B"/>
        <circle cx="210" cy="245" r="2.0" fill="#475569"/>
      </svg>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title on Top */}
        <h2 className="text-2xl font-bold text-slate-900 tracking-tight flex items-baseline gap-1.5 mb-8">
          <span className="font-mono text-slate-400 font-normal text-base select-none">~/</span>About Me
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          {/* Left Bold Punchline */}
          <div className="md:col-span-5">
            <p className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0B192C] leading-tight">
              Striving to own Projects end-to-end
            </p>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed mt-4">
              I enjoy working across the full software lifecycle—from backend systems, APIs, and frontend interfaces to building machine learning models and deploying them into production so real users can rely on them.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed mt-3">
              Currently pursuing my BSc in Computer Science at Gisma University of Applied Sciences.
            </p>
          </div>

          {/* Right 4 Concise Cards */}
          <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="reveal-item stagger-1 p-5 border border-slate-200 bg-[#FBFBFC] hover:border-slate-400 hover:-translate-y-0.5 hover:shadow-sm transition-all duration-200">
              {/*<div className="font-mono text-xs text-slate-400 mb-1.5">[01]</div>*/}
              <p className="text-sm text-slate-700 leading-relaxed">
                Backend systems, relational data integrity, and clean APIs.
              </p>
            </div>

            <div className="reveal-item stagger-2 p-5 border border-slate-200 bg-[#FBFBFC] hover:border-slate-400 hover:-translate-y-0.5 hover:shadow-sm transition-all duration-200">
              {/*<div className="font-mono text-xs text-slate-400 mb-1.5">[02]</div>*/}
              <p className="text-sm text-slate-700 leading-relaxed">
                Responsive, typed frontend interfaces built for usability.
              </p>
            </div>

            <div className="reveal-item stagger-3 p-5 border border-slate-200 bg-[#FBFBFC] hover:border-slate-400 hover:-translate-y-0.5 hover:shadow-sm transition-all duration-200">
              {/*<div className="font-mono text-xs text-slate-400 mb-1.5">[03]</div>*/}
              <p className="text-sm text-slate-700 leading-relaxed">
                Machine learning pipelines and models that turn data into features.
              </p>
            </div>

            <div className="reveal-item stagger-4 p-5 border border-slate-200 bg-[#FBFBFC] hover:border-slate-400 hover:-translate-y-0.5 hover:shadow-sm transition-all duration-200">
              {/*<div className="font-mono text-xs text-slate-400 mb-1.5">[04]</div>*/}
              <p className="text-sm text-slate-700 leading-relaxed">
                Dockerized deployments and CI/CD pipelines ready for users.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
