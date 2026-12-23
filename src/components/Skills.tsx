export default function Skills() {
  return (
    <section id="skills" className="w-full py-16 border-b border-slate-200 blueprint-grid-alt relative overflow-hidden">
      {/* Constellation 6: Skills & Tooling (Top Right Geometric Canopy) */}
      <svg
        className="z-0 absolute right-4 top-4 w-96 h-68 pointer-events-none select-none opacity-40 hidden sm:block"
        viewBox="0 0 380 270"
        fill="none"
        aria-hidden="true"
      >
        <line x1="110" y1="110" x2="200" y2="55" stroke="#334155" strokeWidth="1.2" strokeOpacity="0.55" />
        <line x1="200" y1="55" x2="295" y2="40" stroke="#334155" strokeWidth="1.2" strokeOpacity="0.55" />
        <line x1="295" y1="40" x2="360" y2="125" stroke="#334155" strokeWidth="1.2" strokeOpacity="0.55" />
        <line x1="360" y1="125" x2="280" y2="185" stroke="#334155" strokeWidth="1.2" strokeOpacity="0.55" />
        <line x1="280" y1="185" x2="190" y2="155" stroke="#334155" strokeWidth="1.2" strokeOpacity="0.55" />
        <line x1="190" y1="155" x2="110" y2="110" stroke="#334155" strokeWidth="1.2" strokeOpacity="0.55" />
        <line x1="200" y1="55" x2="280" y2="185" stroke="#334155" strokeWidth="1.2" strokeOpacity="0.55" />
        <circle cx="110" cy="110" r="2.2" fill="#64748B" />
        <circle cx="200" cy="55" r="3.2" fill="#0B192C" />
        <circle cx="295" cy="40" r="2.8" fill="#1E293B" />
        <circle cx="360" cy="125" r="3.4" fill="#0B192C" />
        <circle cx="280" cy="185" r="2.6" fill="#334155" />
        <circle cx="190" cy="155" r="2.2" fill="#475569" />
      </svg>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title on Top */}
        <h2 className="text-2xl font-bold text-slate-900 tracking-tight flex items-baseline gap-1.5 mb-8">
          <span className="font-mono text-slate-400 font-normal text-base select-none">~/</span>Technical Skills
        </h2>

        {/* 6 Balanced Cards in a 2x3 Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* 1. Languages (8) */}
          <div className="reveal-item stagger-1 border border-slate-200 rounded-md p-6 bg-white hover:border-slate-300 transition-colors">
            <h3 className="font-mono text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Languages</h3>
            <div className="flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded border border-slate-200 bg-[#FBFBFC] hover:border-slate-400 hover:-translate-y-0.5 transition-all text-xs font-medium text-slate-800">
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg" className="w-4 h-4 shrink-0" alt="Python" /> Python
              </span>
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded border border-slate-200 bg-[#FBFBFC] hover:border-slate-400 hover:-translate-y-0.5 transition-all text-xs font-medium text-slate-800">
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg" className="w-4 h-4 shrink-0" alt="Java" /> Java
              </span>
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded border border-slate-200 bg-[#FBFBFC] hover:border-slate-400 hover:-translate-y-0.5 transition-all text-xs font-medium text-slate-800">
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg" className="w-4 h-4 shrink-0" alt="TypeScript" /> TypeScript
              </span>
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded border border-slate-200 bg-[#FBFBFC] hover:border-slate-400 hover:-translate-y-0.5 transition-all text-xs font-medium text-slate-800">
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg" className="w-4 h-4 shrink-0" alt="JavaScript" /> JavaScript
              </span>
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded border border-slate-200 bg-[#FBFBFC] hover:border-slate-400 hover:-translate-y-0.5 transition-all text-xs font-medium text-slate-800">
                <svg className="w-4 h-4 shrink-0 text-blue-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <ellipse cx="12" cy="5" rx="9" ry="3" />
                  <path d="M3 5v14a9 3 0 0 0 18 0V5" />
                  <path d="M3 12a9 3 0 0 0 18 0" />
                </svg> SQL
              </span>
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded border border-slate-200 bg-[#FBFBFC] hover:border-slate-400 hover:-translate-y-0.5 transition-all text-xs font-medium text-slate-800">
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/r/r-original.svg" className="w-4 h-4 shrink-0" alt="R" /> R
              </span>
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded border border-slate-200 bg-[#FBFBFC] hover:border-slate-400 hover:-translate-y-0.5 transition-all text-xs font-medium text-slate-800">
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg" className="w-4 h-4 shrink-0" alt="HTML5" /> HTML5
              </span>
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded border border-slate-200 bg-[#FBFBFC] hover:border-slate-400 hover:-translate-y-0.5 transition-all text-xs font-medium text-slate-800">
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg" className="w-4 h-4 shrink-0" alt="CSS3" /> CSS3
              </span>
            </div>
          </div>

          {/* 2. Web & Backend (8) */}
          <div className="reveal-item stagger-2 border border-slate-200 rounded-md p-6 bg-white hover:border-slate-300 transition-colors">
            <h3 className="font-mono text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Web &amp; Backend</h3>
            <div className="flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded border border-slate-200 bg-[#FBFBFC] hover:border-slate-400 hover:-translate-y-0.5 transition-all text-xs font-medium text-slate-800">
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg" className="w-4 h-4 shrink-0" alt="React" /> React
              </span>
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded border border-slate-200 bg-[#FBFBFC] hover:border-slate-400 hover:-translate-y-0.5 transition-all text-xs font-medium text-slate-800">
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vuejs/vuejs-original.svg" className="w-4 h-4 shrink-0" alt="Vue.js" /> Vue.js
              </span>
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded border border-slate-200 bg-[#FBFBFC] hover:border-slate-400 hover:-translate-y-0.5 transition-all text-xs font-medium text-slate-800">
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg" className="w-4 h-4 shrink-0" alt="Node.js" /> Node.js
              </span>
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded border border-slate-200 bg-[#FBFBFC] hover:border-slate-400 hover:-translate-y-0.5 transition-all text-xs font-medium text-slate-800">
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/express/express-original.svg" className="w-4 h-4 shrink-0" alt="Express.js" /> Express.js
              </span>
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded border border-slate-200 bg-[#FBFBFC] hover:border-slate-400 hover:-translate-y-0.5 transition-all text-xs font-medium text-slate-800">
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/django/django-plain.svg" className="w-4 h-4 shrink-0" alt="Django" /> Django
              </span>
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded border border-slate-200 bg-[#FBFBFC] hover:border-slate-400 hover:-translate-y-0.5 transition-all text-xs font-medium text-slate-800">
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/flask/flask-original.svg" className="w-4 h-4 shrink-0" alt="Flask" /> Flask
              </span>
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded border border-slate-200 bg-[#FBFBFC] hover:border-slate-400 hover:-translate-y-0.5 transition-all text-xs font-medium text-slate-800">
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/fastapi/fastapi-original.svg" className="w-4 h-4 shrink-0" alt="FastAPI" /> FastAPI
              </span>
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded border border-slate-200 bg-[#FBFBFC] hover:border-slate-400 hover:-translate-y-0.5 transition-all text-xs font-medium text-slate-800">
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg" className="w-4 h-4 shrink-0" alt="Tailwind CSS" /> Tailwind CSS
              </span>
            </div>
          </div>

          {/* 3. AI, ML & Data (8) */}
          <div className="reveal-item stagger-1 border border-slate-200 rounded-md p-6 bg-white hover:border-slate-300 transition-colors">
            <h3 className="font-mono text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">AI, ML &amp; Data</h3>
            <div className="flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded border border-slate-200 bg-[#FBFBFC] hover:border-slate-400 hover:-translate-y-0.5 transition-all text-xs font-medium text-slate-800">
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/pytorch/pytorch-original.svg" className="w-4 h-4 shrink-0" alt="PyTorch" /> PyTorch
              </span>
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded border border-slate-200 bg-[#FBFBFC] hover:border-slate-400 hover:-translate-y-0.5 transition-all text-xs font-medium text-slate-800">
                <img src="https://huggingface.co/front/assets/huggingface_logo-noborder.svg" className="w-4 h-4 shrink-0" alt="Hugging Face" /> Hugging Face
              </span>
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded border border-slate-200 bg-[#FBFBFC] hover:border-slate-400 hover:-translate-y-0.5 transition-all text-xs font-medium text-slate-800">
                <svg className="w-4 h-4 shrink-0 text-indigo-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z" />
                  <path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65" />
                  <path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65" />
                </svg> LLMs &amp; Fine-Tuning
              </span>
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded border border-slate-200 bg-[#FBFBFC] hover:border-slate-400 hover:-translate-y-0.5 transition-all text-xs font-medium text-slate-800">
                <svg className="w-4 h-4 shrink-0 text-teal-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 12c-2-2.67-4-4-6-4a4 4 0 1 0 0 8c2 0 4-1.33 6-4Zm0 0c2.67 4 4 6 4a4 4 0 0 0 0-8c-2 0-4 1.33-6 4Z" />
                </svg> MLOps
              </span>
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded border border-slate-200 bg-[#FBFBFC] hover:border-slate-400 hover:-translate-y-0.5 transition-all text-xs font-medium text-slate-800">
                <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="#0194E2" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8" />
                  <path d="M21 3v5h-5" />
                  <circle cx="12" cy="12" r="2.3" fill="#0194E2" stroke="none" />
                </svg> MLflow
              </span>
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded border border-slate-200 bg-[#FBFBFC] hover:border-slate-400 hover:-translate-y-0.5 transition-all text-xs font-medium text-slate-800">
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/scikitlearn/scikitlearn-original.svg" className="w-4 h-4 shrink-0" alt="Scikit-Learn" /> Scikit-Learn
              </span>
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded border border-slate-200 bg-[#FBFBFC] hover:border-slate-400 hover:-translate-y-0.5 transition-all text-xs font-medium text-slate-800">
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/pandas/pandas-original.svg" className="w-4 h-4 shrink-0" alt="Pandas" /> Pandas
              </span>
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded border border-slate-200 bg-[#FBFBFC] hover:border-slate-400 hover:-translate-y-0.5 transition-all text-xs font-medium text-slate-800">
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/numpy/numpy-original.svg" className="w-4 h-4 shrink-0" alt="NumPy" /> NumPy
              </span>
            </div>
          </div>

          {/* 4. Databases (5) */}
          <div className="reveal-item stagger-2 border border-slate-200 rounded-md p-6 bg-white hover:border-slate-300 transition-colors">
            <h3 className="font-mono text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Databases</h3>
            <div className="flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded border border-slate-200 bg-[#FBFBFC] hover:border-slate-400 hover:-translate-y-0.5 transition-all text-xs font-medium text-slate-800">
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg" className="w-4 h-4 shrink-0" alt="PostgreSQL" /> PostgreSQL
              </span>
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded border border-slate-200 bg-[#FBFBFC] hover:border-slate-400 hover:-translate-y-0.5 transition-all text-xs font-medium text-slate-800">
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg" className="w-4 h-4 shrink-0" alt="MongoDB" /> MongoDB
              </span>
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded border border-slate-200 bg-[#FBFBFC] hover:border-slate-400 hover:-translate-y-0.5 transition-all text-xs font-medium text-slate-800">
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg" className="w-4 h-4 shrink-0" alt="MySQL" /> MySQL
              </span>
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded border border-slate-200 bg-[#FBFBFC] hover:border-slate-400 hover:-translate-y-0.5 transition-all text-xs font-medium text-slate-800">
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/sqlite/sqlite-original.svg" className="w-4 h-4 shrink-0" alt="SQLite" /> SQLite
              </span>
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded border border-slate-200 bg-[#FBFBFC] hover:border-slate-400 hover:-translate-y-0.5 transition-all text-xs font-medium text-slate-800">
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/supabase/supabase-original.svg" className="w-4 h-4 shrink-0" alt="Supabase" /> Supabase
              </span>
            </div>
          </div>

          {/* 5. Cloud & DevOps (7) */}
          <div className="reveal-item stagger-1 border border-slate-200 rounded-md p-6 bg-white hover:border-slate-300 transition-colors">
            <h3 className="font-mono text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Cloud &amp; DevOps</h3>
            <div className="flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded border border-slate-200 bg-[#FBFBFC] hover:border-slate-400 hover:-translate-y-0.5 transition-all text-xs font-medium text-slate-800">
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-line.svg" className="w-4 h-4 shrink-0" alt="AWS" /> AWS
              </span>
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded border border-slate-200 bg-[#FBFBFC] hover:border-slate-400 hover:-translate-y-0.5 transition-all text-xs font-medium text-slate-800">
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/azure/azure-original.svg" className="w-4 h-4 shrink-0" alt="Azure" /> Azure
              </span>
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded border border-slate-200 bg-[#FBFBFC] hover:border-slate-400 hover:-translate-y-0.5 transition-all text-xs font-medium text-slate-800">
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/oracle/oracle-original.svg" className="w-4 h-4 shrink-0" alt="Oracle Cloud" /> Oracle Cloud (OCI)
              </span>
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded border border-slate-200 bg-[#FBFBFC] hover:border-slate-400 hover:-translate-y-0.5 transition-all text-xs font-medium text-slate-800">
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg" className="w-4 h-4 shrink-0" alt="Docker" /> Docker
              </span>
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded border border-slate-200 bg-[#FBFBFC] hover:border-slate-400 hover:-translate-y-0.5 transition-all text-xs font-medium text-slate-800">
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nginx/nginx-original.svg" className="w-4 h-4 shrink-0" alt="Nginx" /> Nginx
              </span>
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded border border-slate-200 bg-[#FBFBFC] hover:border-slate-400 hover:-translate-y-0.5 transition-all text-xs font-medium text-slate-800">
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/linux/linux-original.svg" className="w-4 h-4 shrink-0" alt="Linux" /> Linux
              </span>
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded border border-slate-200 bg-[#FBFBFC] hover:border-slate-400 hover:-translate-y-0.5 transition-all text-xs font-medium text-slate-800">
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg" className="w-4 h-4 shrink-0" alt="Git" /> Git
              </span>
            </div>
          </div>

          {/* 6. Engineering & Workflow (8) */}
          <div className="reveal-item stagger-2 border border-slate-200 rounded-md p-6 bg-white hover:border-slate-300 transition-colors">
            <h3 className="font-mono text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Engineering &amp; Workflow</h3>
            <div className="flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded border border-slate-200 bg-[#FBFBFC] hover:border-slate-400 hover:-translate-y-0.5 transition-all text-xs font-medium text-slate-800">
                <svg className="w-4 h-4 shrink-0 text-sky-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5c0 1.1.9 2 2 2h1" />
                  <path d="M16 21h1a2 2 0 0 0 2-2v-5c0-1.1.9-2 2-2a2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1" />
                </svg> REST APIs
              </span>
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded border border-slate-200 bg-[#FBFBFC] hover:border-slate-400 hover:-translate-y-0.5 transition-all text-xs font-medium text-slate-800">
                <svg className="w-4 h-4 shrink-0 text-teal-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M8 3 4 7l4 4" />
                  <path d="M4 7h16" />
                  <path d="m16 21 4-4-4-4" />
                  <path d="M20 17H4" />
                </svg> WebSockets
              </span>
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded border border-slate-200 bg-[#FBFBFC] hover:border-slate-400 hover:-translate-y-0.5 transition-all text-xs font-medium text-slate-800">
                <svg className="w-4 h-4 shrink-0 text-emerald-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
                  <path d="m9 12 2 2 4-4" />
                </svg> Authentication
              </span>
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded border border-slate-200 bg-[#FBFBFC] hover:border-slate-400 hover:-translate-y-0.5 transition-all text-xs font-medium text-slate-800">
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/githubactions/githubactions-original.svg" className="w-4 h-4 shrink-0" alt="CI/CD" /> CI/CD &amp; GitHub Actions
              </span>
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded border border-slate-200 bg-[#FBFBFC] hover:border-slate-400 hover:-translate-y-0.5 transition-all text-xs font-medium text-slate-800">
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/pytest/pytest-original.svg" className="w-4 h-4 shrink-0" alt="Testing" /> Automated Testing
              </span>
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded border border-slate-200 bg-[#FBFBFC] hover:border-slate-400 hover:-translate-y-0.5 transition-all text-xs font-medium text-slate-800">
                <svg className="w-4 h-4 shrink-0 text-indigo-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect width="18" height="18" x="3" y="3" rx="3" />
                  <path d="m7 10 3 2.5L7 15" />
                  <path d="M12 15h4.5" />
                  <path d="M16.5 5.6 17.05 7.65 19.1 8.2 17.05 8.75 16.5 10.8 15.95 8.75 13.9 8.2 15.95 7.65Z" fill="currentColor" stroke="none" />
                </svg> AI Coding Agents
              </span>
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded border border-slate-200 bg-[#FBFBFC] hover:border-slate-400 hover:-translate-y-0.5 transition-all text-xs font-medium text-slate-800">
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/jira/jira-original.svg" className="w-4 h-4 shrink-0" alt="Jira" /> Agile &amp; Jira
              </span>
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded border border-slate-200 bg-[#FBFBFC] hover:border-slate-400 hover:-translate-y-0.5 transition-all text-xs font-medium text-slate-800">
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postman/postman-original.svg" className="w-4 h-4 shrink-0" alt="Postman" /> Postman
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
