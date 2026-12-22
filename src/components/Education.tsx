import { useState, useEffect } from 'react';
import hackathonPdf from '../assets/pdfs/certificate_of_achievement.pdf';
import aiWorkshopPdf from '../assets/pdfs/ai_coding_workshop_certificate.pdf';
import thinkCellPdf from '../assets/pdfs/think_cell_certificate.pdf';
import pytorchCertPdf from '../assets/pdfs/deeplearning_ai_pytorch_specialization.pdf';
import huggingFaceCertPdf from '../assets/pdfs/coursera_generative_ai_huggingface_specialization.pdf';
import mlopsCertPdf from '../assets/pdfs/coursera_mlops_specialization.pdf';
import genAiLlmsCertPdf from '../assets/pdfs/coursera_generative_ai_with_llms.pdf';
import mlProdCertPdf from '../assets/pdfs/coursera_machine_learning_in_production.pdf';

import pytorchImg from '../assets/images/certs/pytorch.png';
import huggingFaceImg from '../assets/images/certs/huggingface.png';
import mlopsImg from '../assets/images/certs/mlops.png';
import genAiLlmsImg from '../assets/images/certs/genai-llm.png';
import mlProdImg from '../assets/images/certs/ml-production.png';
import hackathonImg from '../assets/images/certs/hackathon.png';
import aiWorkshopImg from '../assets/images/certs/ai-workshop.png';
import thinkCellImg from '../assets/images/certs/think-cell.png';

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
  imageUrl: string;
}

const CERTIFICATES: CertificateItem[] = [
  {
    id: 'pytorch',
    category: 'specialization',
    title: 'PyTorch for Deep Learning',
    badge: 'Professional Certificate',
    issuer: 'DeepLearning.AI · Coursera',
    date: '11/2026',
    description: 'Deep learning architectures, TorchVision, and deployment.',
    skills: ['PyTorch', 'TorchVision', 'Neural Networks'],
    verifyUrl: 'https://coursera.org/verify/professional-cert/B6GBPOB4YA0Q',
    pdfUrl: pytorchCertPdf,
    imageUrl: pytorchImg,
  },
  {
    id: 'huggingface',
    category: 'specialization',
    title: 'Generative AI Development with Hugging Face',
    badge: 'Specialization',
    issuer: 'DeepLearning.AI & Hugging Face',
    date: '11/2026',
    description: 'Transformers, Gradio, Spaces, and multimodal AI apps.',
    skills: ['Transformers', 'Gradio', 'Spaces'],
    verifyUrl: 'https://coursera.org/verify/specialization/W19U05UZ5S7W',
    pdfUrl: huggingFaceCertPdf,
    imageUrl: huggingFaceImg,
  },
  {
    id: 'mlops',
    category: 'specialization',
    title: 'MLOps | Machine Learning Operations',
    badge: 'Specialization',
    issuer: 'Duke University · Coursera',
    date: '11/2026',
    description: 'MLOps pipelines with SageMaker, Azure ML, and MLflow.',
    skills: ['MLOps', 'SageMaker', 'MLflow'],
    verifyUrl: 'https://coursera.org/verify/specialization/JNUAZANGZHI5',
    pdfUrl: mlopsCertPdf,
    imageUrl: mlopsImg,
  },
  {
    id: 'genai-llm',
    category: 'specialization',
    title: 'Generative AI with Large Language Models',
    badge: 'Course Certificate',
    issuer: 'DeepLearning.AI & AWS',
    date: '11/2026',
    description: 'LLM fine-tuning (PEFT/LoRA), RLHF, and AWS deployment.',
    skills: ['LLMs', 'PEFT / LoRA', 'RLHF'],
    verifyUrl: 'https://coursera.org/verify/I29J8HZCYNWS',
    pdfUrl: genAiLlmsCertPdf,
    imageUrl: genAiLlmsImg,
  },
  {
    id: 'ml-production',
    category: 'specialization',
    title: 'Machine Learning in Production',
    badge: 'Course Certificate',
    issuer: 'DeepLearning.AI · Coursera',
    date: '11/2026',
    description: 'Production ML pipelines, monitoring, and drift handling.',
    skills: ['ML Pipelines', 'Monitoring'],
    verifyUrl: 'https://coursera.org/verify/46IL7Q6GANPH',
    pdfUrl: mlProdCertPdf,
    imageUrl: mlProdImg,
  },
  {
    id: 'hackathon',
    category: 'award',
    title: '2nd Place Winner',
    badge: 'Hackathon Award',
    issuer: 'Nexus Hackathon · Gisma',
    date: '06/2026',
    description: '3-hour AI prototype sprint and live pitch to judges.',
    skills: ['AI Prototyping', 'Pitch'],
    pdfUrl: hackathonPdf,
    imageUrl: hackathonImg,
  },
  {
    id: 'ai-workshop',
    category: 'award',
    title: 'AI Coding Workshop',
    badge: 'Industry Workshop',
    issuer: 'Open VSX · Berlin',
    date: '09/2026',
    description: 'AI-assisted development and agentic workflow workshop.',
    skills: ['AI Workflows', 'Toolchains'],
    pdfUrl: aiWorkshopPdf,
    imageUrl: aiWorkshopImg,
  },
  {
    id: 'think-cell',
    category: 'award',
    title: 'think-cell Data Storyteller',
    badge: 'Professional Training',
    issuer: 'think-cell · Berlin',
    date: '09/2026',
    description: 'Quantitative data visualization and executive storytelling.',
    skills: ['Data Analytics', 'Charts'],
    pdfUrl: thinkCellPdf,
    imageUrl: thinkCellImg,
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
        {/* Section Title on Top */}
        <h2 className="text-2xl font-bold text-slate-900 tracking-tight flex items-baseline gap-1.5 mb-8">
          <span className="font-mono text-slate-400 font-normal text-base select-none">~/</span>Education & Awards
        </h2>

        <div className="space-y-12">
          {/* 1. DEGREE PROGRAM */}
          <div>
            <div className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-3 font-semibold">
              Degree Program
            </div>

            <div className="reveal-item border border-slate-200 p-6 sm:p-7 bg-[#FBFBFC] hover:border-slate-400 hover:-translate-y-1 hover:shadow-md transition-all duration-200">
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline gap-1 mb-1">
                <h3 className="text-lg sm:text-xl font-bold text-slate-900">BSc Computer Science</h3>
                <span className="font-mono text-xs font-medium text-slate-500">2023 – 2027</span>
              </div>
              <div className="text-sm font-medium text-slate-700">Gisma University of Applied Sciences</div>
              <div className="text-xs font-mono text-slate-500 mb-5">Berlin, Germany</div>

              <div className="border-t border-slate-200/80 pt-4">
                <h4 className="font-mono text-xs font-bold text-slate-400 uppercase tracking-wider mb-2.5">Relevant Modules</h4>
                <div className="flex flex-wrap gap-1.5">
                  <span className="text-[11px] font-mono px-2 py-0.5 bg-white border border-slate-200 text-slate-700">Data Structures & Algorithms</span>
                  <span className="text-[11px] font-mono px-2 py-0.5 bg-white border border-slate-200 text-slate-700">Advanced Programming</span>
                  <span className="text-[11px] font-mono px-2 py-0.5 bg-white border border-slate-200 text-slate-700">Databases & Big Data</span>
                  <span className="text-[11px] font-mono px-2 py-0.5 bg-white border border-slate-200 text-slate-700">Operating Systems</span>
                  <span className="text-[11px] font-mono px-2 py-0.5 bg-white border border-slate-200 text-slate-700">Computer Networks</span>
                  <span className="text-[11px] font-mono px-2 py-0.5 bg-white border border-slate-200 text-slate-700">Software Engineering</span>
                  <span className="text-[11px] font-mono px-2 py-0.5 bg-white border border-slate-200 text-slate-700">Artificial Intelligence & ML</span>
                  <span className="text-[11px] font-mono px-2 py-0.5 bg-white border border-slate-200 text-slate-700">Applied Statistical Modeling</span>
                  <span className="text-[11px] font-mono px-2 py-0.5 bg-white border border-slate-200 text-slate-700">App & Web Development</span>
                  <span className="text-[11px] font-mono px-2 py-0.5 bg-white border border-slate-200 text-slate-700">Cyber Security</span>
                  <span className="text-[11px] font-mono px-2 py-0.5 bg-white border border-slate-200 text-slate-700">Statistics</span>
                  <span className="text-[11px] font-mono px-2 py-0.5 bg-white border border-slate-200 text-slate-700">Mathematical Foundations</span>
                </div>
              </div>
            </div>
          </div>

          {/* 2. CERTIFICATIONS & HONORS (4 per row) */}
          <div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
              <div className="text-xs font-mono uppercase tracking-wider text-slate-400 font-semibold">
                Certifications & Honors
              </div>

              {/* Filter Tabs */}
              <div className="inline-flex items-center gap-1 bg-slate-100 p-0.5 border border-slate-200 self-start sm:self-auto">
                <button
                  onClick={() => setFilter('all')}
                  className={`px-2.5 py-1 text-xs font-mono transition-colors ${
                    filter === 'all'
                      ? 'bg-white text-slate-900 font-bold shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  All
                </button>
                <button
                  onClick={() => setFilter('specialization')}
                  className={`px-2.5 py-1 text-xs font-mono transition-colors ${
                    filter === 'specialization'
                      ? 'bg-white text-slate-900 font-bold shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  AI & Specializations
                </button>
                <button
                  onClick={() => setFilter('award')}
                  className={`px-2.5 py-1 text-xs font-mono transition-colors ${
                    filter === 'award'
                      ? 'bg-white text-slate-900 font-bold shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Awards & Workshops
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
              {filteredCertificates.map((cert) => (
                <div
                  key={cert.id}
                  className="reveal-item flex flex-col justify-between border border-slate-200 bg-[#FBFBFC] overflow-hidden hover:border-slate-400 hover:-translate-y-1 hover:shadow-md transition-all duration-200 group"
                >
                  <div>
                    {/* Certificate Thumbnail Image */}
                    <a
                      href={cert.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block w-full h-32 border-b border-slate-200 bg-white overflow-hidden"
                    >
                      <img
                        src={cert.imageUrl}
                        alt={cert.title}
                        className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-200"
                      />
                    </a>

                    <div className="p-4">
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="inline-flex items-center text-[9px] font-mono font-bold uppercase tracking-wider px-1.5 py-0.5 bg-slate-100 text-slate-700 border border-slate-200 truncate">
                          {cert.badge}
                        </span>
                        <span className="font-mono text-[10px] text-slate-500 font-medium shrink-0">{cert.date}</span>
                      </div>

                      <h3 className="text-sm font-bold text-slate-900 group-hover:text-[#0B192C] transition-colors leading-snug">
                        {cert.title}
                      </h3>
                      <div className="text-[11px] font-mono text-slate-500 mt-0.5">{cert.issuer}</div>

                      <p className="text-xs text-slate-600 leading-relaxed mt-2 border-t border-slate-200/70 pt-2">
                        {cert.description}
                      </p>

                      <div className="flex flex-wrap gap-1 mt-2.5">
                        {cert.skills.map((skill, idx) => (
                          <span
                            key={idx}
                            className="text-[10px] font-mono px-1.5 py-0.5 bg-white border border-slate-200 text-slate-600"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Bottom Actions: Verify URL & PDF */}
                  <div className={`px-4 py-2.5 border-t border-slate-200/80 flex items-center ${cert.verifyUrl ? 'justify-between' : 'justify-end'} gap-2`}>
                    {cert.verifyUrl && (
                      <a
                        href={cert.verifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[11px] font-mono font-medium text-[#1E3A8A] hover:text-[#0B192C] hover:underline"
                      >
                        <span>Verify</span>
                        <span>↗</span>
                      </a>
                    )}

                    <a
                      href={cert.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[11px] font-mono font-medium text-slate-700 hover:text-black border border-slate-200 hover:border-slate-400 bg-white px-2 py-0.5 transition-colors"
                    >
                      <span>PDF</span>
                      <span className="text-slate-400">↗</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
