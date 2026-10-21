import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ProjectCard, type ProjectCardData, type ProjectCategory } from './ProjectCard';
import { SectionHeader } from './SectionHeader';

const projects: ProjectCardData[] = [
  {
    id: '01',
    title: 'RozgarPe App',
    description:
      'RozgarPe is a two-sided marketplace connecting employers with domestic service professionals for long-term hiring. Built the mobile application end-to-end, using Go (Gin) and PostgreSQL for the backend and Flutter for the frontend.',
    tags: ['GO', 'POSTGRESQL', 'FLUTTER', 'FIREBASE'],
    category: 'mobile',
    previewImage: '/rozgarpe-preview.png',
    previewLabel: 'APP PREVIEW',
    previewDeviceFrame: true,
  },
  {
    id: '02',
    title: 'KAVACH',
    description:
      "An AI-assisted audit and vigilance platform for India's ₹83,180 Cr MPLADS infrastructure scheme across 543 Lok Sabha constituencies. Features interactive Leaflet GIS risk heatmaps, XGBoost and Isolation Forest models with SHAP explainability to detect budget anomalies and project delays, and image forensics using 2D Fourier FFT analysis.",
    tags: [
      'REACT',
      'TYPESCRIPT',
      'FASTAPI',
      'SPRING BOOT',
      'POSTGRESQL',
      'XGBOOST',
    ],
    category: 'web',
    repoUrl: 'https://github.com/ShrestHitz/KAVACH',
    liveUrl: 'https://kavach-space.vercel.app/',
    previewImage: '/kavach-preview.png',
    previewLabel: 'APP PREVIEW',
    previewDeviceFrame: true,
    previewImageClassName: 'object-left',
  },
  {
    id: '03',
    title: 'CampusKart',
    description:
      'A cross-platform hyper-local campus marketplace and flatmate finder enabling students to buy, sell, and rent academic essentials, electronics, bicycles, and off-campus housing. Features real-time WebSocket messaging with JWT authentication, secure S3 presigned uploads, SRM student email verification with cryptographically signed badges, 11-language localization, and containerized Go backend services on Render.',
    tags: [
      'FLUTTER',
      'DART',
      'GO',
      'POSTGRESQL',
      'WEBSOCKETS',
      'DOCKER',
    ],
    category: 'mobile',
    repoUrl: 'https://github.com/ShrestHitz/CampusKart',
    previewImage: '/campuskart-preview.png',
    previewLabel: 'APP PREVIEW',
    previewDeviceFrame: true,
  },
  {
    id: '04',
    title: 'Shelves',
    description:
      'A full-stack academic management platform that helps students organize assignments, track exams, and access curated study resources in one place, streamlining academic workflows and reducing the need for multiple tools. Features a normalized MySQL database (up to 3NF), scalable REST APIs, and seamless frontend-backend integration for efficient data management and reliable performance.',
    tags: ['JAVA', 'SPRING BOOT', 'REACT', 'MYSQL', 'REST APIs'],
    category: 'web',
    repoUrl: 'https://github.com/ShrestHitz/Shelves',
    previewImage: '/shelves-preview.png',
    previewLabel: 'PROJECT SCREENSHOT',
    previewDeviceFrame: true,
  },
  {
    id: '05',
    title: 'UniVerse',
    description:
      'A full-stack college discovery platform that enables Indian engineering aspirants to search, compare, and explore colleges using placement statistics, rankings, reviews, and real JEE cutoff data across 15+ colleges, 50+ courses, and 3 entrance exams. Includes a 10-table relational database, side-by-side comparison of up to 3 colleges across 10 metrics, and advanced filtering, search, sorting, and pagination capabilities.',
    tags: [
      'NEXT.JS',
      'TYPESCRIPT',
      'PRISMA',
      'POSTGRESQL',
      'NEXTAUTH',
    ],
    category: 'web',
    repoUrl: 'https://github.com/ShrestHitz/UniVerse-College-discovery-platform',
    liveUrl: 'https://uni-verse-college-discovery-platfor-orcin.vercel.app/',
    previewImage: '/universe-preview.png',
    previewLabel: 'APP PREVIEW',
    previewDeviceFrame: true,
  },
];

type FilterTab = 'all' | ProjectCategory;

const TABS: { label: string; value: FilterTab }[] = [
  { label: 'ALL', value: 'all' },
  { label: 'WEB', value: 'web' },
  { label: 'MOBILE', value: 'mobile' },
  { label: 'DESKTOP APP', value: 'desktop' },
];

export function Projects() {
  const [activeTab, setActiveTab] = useState<FilterTab>('all');

  const filtered = activeTab === 'all'
    ? projects
    : projects.filter((p) => p.category === activeTab);

  return (
    <section id="projects" aria-labelledby="projects-heading" className="scroll-mt-8">
      <SectionHeader title="Projects" />
      <h2 id="projects-heading" className="sr-only">
        Projects
      </h2>

      {/* Filter tabs */}
      <div className="mb-6 flex flex-wrap gap-2">
        {TABS.map((tab) => (
          <button
            key={tab.value}
            onClick={() => setActiveTab(tab.value)}
            className={[
              'rounded-full border px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.1em] transition-colors',
              activeTab === tab.value
                ? 'border-neutral-900 bg-neutral-900 text-white dark:border-neutral-100 dark:bg-neutral-100 dark:text-neutral-900'
                : 'border-neutral-300 bg-transparent text-neutral-500 hover:border-neutral-500 hover:text-neutral-700 dark:border-neutral-700 dark:text-neutral-400 dark:hover:border-neutral-500 dark:hover:text-neutral-200',
            ].join(' ')}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="border-y border-neutral-200/80 dark:border-neutral-800/95">
        <AnimatePresence mode="popLayout">
          {filtered.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22, delay: index * 0.05 }}
            >
              <ProjectCard project={project} index={index} />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </section>
  );
}
