import { useState, useEffect } from 'react';
import hackathonPdf from '../assets/pdfs/certificate_of_achievement.pdf';
import aiWorkshopPdf from '../assets/pdfs/ai_coding_workshop_certificate.pdf';
import thinkCellPdf from '../assets/pdfs/think_cell_certificate.pdf';
import pytorchCertPdf from '../assets/pdfs/deeplearning_ai_pytorch_specialization.pdf';
import huggingFaceCertPdf from '../assets/pdfs/coursera_generative_ai_huggingface_specialization.pdf';
import mlopsCertPdf from '../assets/pdfs/coursera_mlops_specialization.pdf';
import genAiLlmsCertPdf from '../assets/pdfs/coursera_generative_ai_with_llms.pdf';
import mlProdCertPdf from '../assets/pdfs/coursera_machine_learning_in_production.pdf';

interface CertificateItem {
  id: string;
  category: 'specialization' | 'award';
  title: string;
  badge: string;
  issuer: string;
  date: string;
  description: string;
  skills: string[];
  verifyUrl?: string;
  pdfUrl: string;
}

const CERTIFICATES: CertificateItem[] = [
  // 1. PyTorch for Deep Learning
  {
    id: 'pytorch',
    category: 'specialization',
    title: 'PyTorch for Deep Learning',
    badge: 'Professional Certificate',
    issuer: 'DeepLearning.AI · Coursera',
    date: '11/2026',
    description: 'Mastered deep learning architectures, tensor autograd, neural networks, TorchVision, and production deployment.',
    skills: ['PyTorch', 'TorchVision', 'Neural Networks', 'Deployment'],
    verifyUrl: 'https://coursera.org/verify/professional-cert/B6GBPOB4YA0Q',
    pdfUrl: pytorchCertPdf,
  },
  // 2. Generative AI Development with Hugging Face
  {
    id: 'huggingface',
    category: 'specialization',
    title: 'Generative AI Development with Hugging Face',
    badge: 'Specialization',
    issuer: 'DeepLearning.AI & Hugging Face · Coursera',
    date: '11/2026',
    description: 'Built generative AI applications using Hugging Face Transformers, Gradio, Spaces, and multimodal pipelines.',
    skills: ['Transformers', 'Gradio', 'Spaces', 'Multimodal AI'],
    verifyUrl: 'https://coursera.org/verify/specialization/W19U05UZ5S7W',
    pdfUrl: huggingFaceCertPdf,
  },
  // 3. MLOps | Machine Learning Operations
  {
    id: 'mlops',
    category: 'specialization',
    title: 'MLOps | Machine Learning Operations',
    badge: 'Specialization',
    issuer: 'Duke University · Coursera',
    date: '11/2026',
    description: 'Engineered production MLOps pipelines on AWS SageMaker and Azure ML with MLflow tracking and ONNX containerization.',
    skills: ['MLOps', 'SageMaker', 'MLflow', 'Azure ML', 'ONNX'],
    verifyUrl: 'https://coursera.org/verify/specialization/JNUAZANGZHI5',
    pdfUrl: mlopsCertPdf,
  },
  // 4. Generative AI with Large Language Models
  {
    id: 'genai-llm',
    category: 'specialization',
    title: 'Generative AI with Large Language Models',
    badge: 'Course Certificate',
    issuer: 'DeepLearning.AI & AWS · Coursera',
    date: '11/2026',
    description: 'Trained and aligned LLMs with instruction fine-tuning (PEFT/LoRA), RLHF, and scalable AWS deployment.',
    skills: ['LLMs', 'PEFT / LoRA', 'RLHF', 'AWS GenAI'],
    verifyUrl: 'https://coursera.org/verify/I29J8HZCYNWS',
    pdfUrl: genAiLlmsCertPdf,
  },
  // 5. Machine Learning in Production
  {
    id: 'ml-production',
    category: 'specialization',
    title: 'Machine Learning in Production',
    badge: 'Course Certificate',
    issuer: 'DeepLearning.AI · Coursera',
    date: '11/2026',
    description: 'Architected end-to-end production ML pipelines, continuous monitoring, and drift mitigation.',
    skills: ['ML Pipelines', 'Model Monitoring', 'Data Drift'],
    verifyUrl: 'https://coursera.org/verify/46IL7Q6GANPH',
    pdfUrl: mlProdCertPdf,
  },
  // 6. Nexus Hackathon Winner
  {
    id: 'hackathon',
    category: 'award',
    title: '2nd Place Winner',
    badge: 'Hackathon Award',
    issuer: 'Nexus Hackathon: The Odyssey · Gisma',
    date: '06/2026',
    description: 'Awarded 2nd place in a 3-person team for rapid AI prototype engineering and technical business pitch in a 3-hour sprint.',
    skills: ['AI Prototyping', 'Rapid Engineering'],
    pdfUrl: hackathonPdf,
  },
  // 7. AI Coding Workshop
  {
    id: 'ai-workshop',
    category: 'award',
    title: 'AI Coding Workshop',
    badge: 'Industry Workshop',
    issuer: 'Sponsored by Open VSX · Berlin',
    date: '09/2026',
    description: 'Hands-on technical workshop on AI-assisted development, agentic workflows, and modern toolchains.',
    skills: ['AI Workflows', 'Developer Toolchains'],
    pdfUrl: aiWorkshopPdf,
  },
  // 8. think-cell Professional Data Storyteller
  {
    id: 'think-cell',
    category: 'award',
    title: 'think-cell Professional Data Storyteller',
    badge: 'Professional Training',
    issuer: 'think-cell Software · Berlin',
    date: '09/2026',
    description: 'Practical certification in quantitative data analytics, chart architecture, and executive data presentation.',
    skills: ['Data Analytics', 'Chart Architecture'],
    pdfUrl: thinkCellPdf,
  },
];

export default function Education() {
  const [filter, setFilter] = useState<'all' | 'specialization' | 'award'>('all');

  useEffect(() => {
    const items = document.querySelectorAll('#education .reveal-item');
    items.forEach((item) => item.classList.add('is-revealed'));
  }, [filter]);

  const filteredCertificates = CERTIFICATES.filter((cert) => {
    if (filter === 'all') return true;
    return cert.category === filter;
  });

  return (
    <section id="education" className="w-full py-16 border-b border-slate-200 blueprint-grid relative overflow-hidden">
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="md:grid md:grid-cols-12 md:gap-10 items-start">
          {/* Left Column: Sticky Section Title */}
          <div className="md:col-span-3 mb-8 md:mb-0 md:sticky md:top-24">
            <h2 className="text-2xl font-bold text-slate-900 tracking-tight flex items-baseline gap-1.5">
              <span className="font-mono text-slate-400 font-normal text-base select-none">~/</span>Education & Awards
            </h2>
          </div>

          {/* Right Column: Content Flow */}
          <div className="md:col-span-9 space-y-12">
            {/* ================================================= */}
            {/* 1. DEGREE PROGRAM                                 */}
            {/* ================================================= */}
            <div>
              <div className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-3 font-semibold">
                Degree Program
              </div>

              <div className="reveal-item border border-slate-200 rounded-md p-6 sm:p-7 bg-[#FBFBFC] hover:border-slate-400 hover:-translate-y-1 hover:shadow-md transition-all duration-200">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline gap-1 mb-1">
                  <h3 className="text-lg sm:text-xl font-bold text-slate-900">BSc Computer Science</h3>
                  <span className="font-mono text-xs font-medium text-slate-500">2023 – 2027</span>
                </div>
                <div className="text-sm font-medium text-slate-700">Gisma University of Applied Sciences</div>
                <div className="text-xs font-mono text-slate-500 mb-5">Berlin, Germany</div>

                <div className="border-t border-slate-200/80 pt-4">
                  <h4 className="font-mono text-xs font-bold text-slate-400 uppercase tracking-wider mb-2.5">Relevant Modules</h4>
                  <div className="flex flex-wrap gap-1.5">
                    <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-white border border-slate-200 text-slate-700">Data Structures & Algorithms</span>
                    <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-white border border-slate-200 text-slate-700">Advanced Programming</span>
                    <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-white border border-slate-200 text-slate-700">Databases & Big Data</span>
                    <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-white border border-slate-200 text-slate-700">Operating Systems</span>
                    <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-white border border-slate-200 text-slate-700">Computer Networks</span>
                    <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-white border border-slate-200 text-slate-700">Software Engineering</span>
                    <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-white border border-slate-200 text-slate-700">Artificial Intelligence & ML</span>
                    <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-white border border-slate-200 text-slate-700">Applied Statistical Modeling</span>
                    <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-white border border-slate-200 text-slate-700">App & Web Development</span>
                    <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-white border border-slate-200 text-slate-700">Cyber Security</span>
                    <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-white border border-slate-200 text-slate-700">Statistics</span>
                    <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-white border border-slate-200 text-slate-700">Mathematical Foundations</span>
                  </div>
                </div>
              </div>
            </div>

            {/* ================================================= */}
            {/* 2. VERIFIED CREDENTIALS, SPECIALIZATIONS & AWARDS */}
            {/* ================================================= */}
            <div>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                <div className="text-xs font-mono uppercase tracking-wider text-slate-400 font-semibold">
                  Certifications & Honors
                </div>

                {/* Filter Tabs */}
                <div className="inline-flex items-center gap-1 bg-slate-100 p-0.5 rounded-md border border-slate-200 self-start sm:self-auto">
                  <button
                    onClick={() => setFilter('all')}
                    className={`px-2.5 py-1 text-xs font-mono rounded transition-colors ${
                      filter === 'all'
                        ? 'bg-white text-slate-900 font-bold shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    All
                  </button>
                  <button
                    onClick={() => setFilter('specialization')}
                    className={`px-2.5 py-1 text-xs font-mono rounded transition-colors ${
                      filter === 'specialization'
                        ? 'bg-white text-slate-900 font-bold shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    AI & Specializations
                  </button>
                  <button
                    onClick={() => setFilter('award')}
                    className={`px-2.5 py-1 text-xs font-mono rounded transition-colors ${
                      filter === 'award'
                        ? 'bg-white text-slate-900 font-bold shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Awards & Workshops
                  </button>
                </div>
              </div>

              {/* Grid of Credentials */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-stretch">
                {filteredCertificates.map((cert) => (
                  <div
                    key={cert.id}
                    className="reveal-item flex flex-col justify-between border border-slate-200 rounded-md p-5 bg-[#FBFBFC] hover:border-slate-400 hover:-translate-y-1 hover:shadow-md transition-all duration-200 group"
                  >
                    {/* Top Segment: Meta & Badge */}
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2.5">
                        <span className="inline-flex items-center text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-slate-100 text-slate-700 border border-slate-200">
                          {cert.badge}
                        </span>
                        <span className="font-mono text-xs text-slate-500 font-medium">{cert.date}</span>
                      </div>

                      {/* Title & Issuer */}
                      <h3 className="text-base font-bold text-slate-900 group-hover:text-[#0B192C] transition-colors leading-snug">
                        {cert.title}
                      </h3>
                      <div className="text-xs font-mono text-slate-500 mt-1">{cert.issuer}</div>

                      {/* Description */}
                      <p className="text-xs text-slate-600 leading-relaxed mt-2.5 border-t border-slate-200/70 pt-2.5">
                        {cert.description}
                      </p>

                      {/* Skills Chips */}
                      <div className="flex flex-wrap gap-1 mt-3">
                        {cert.skills.map((skill, idx) => (
                          <span
                            key={idx}
                            className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-white border border-slate-200 text-slate-600"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Bottom Actions: Verify URL & PDF */}
                    <div className={`mt-5 pt-3 border-t border-slate-200/80 flex items-center ${cert.verifyUrl ? 'justify-between' : 'justify-end'} gap-2`}>
                      {cert.verifyUrl && (
                        <a
                          href={cert.verifyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-mono font-medium text-[#1E3A8A] hover:text-[#0B192C] hover:underline"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          <span>Coursera Verify</span>
                          <span className="text-xs">↗</span>
                        </a>
                      )}

                      <a
                        href={cert.pdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-slate-700 group-hover:text-black border border-slate-200 group-hover:border-slate-400 bg-white hover:bg-slate-50 px-2.5 py-1 rounded transition-colors shadow-2xs"
                      >
                        <svg className="w-3.5 h-3.5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
                        </svg>
                        <span>PDF</span>
                        <span className="text-slate-400 group-hover:translate-x-0.5 transition-transform">↗</span>
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}