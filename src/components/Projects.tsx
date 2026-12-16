import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ProjectCard, type ProjectCardData, type ProjectCategory } from './ProjectCard';
import { SectionHeader } from './SectionHeader';

const projects: ProjectCardData[] = [
  {
    id: '01',
    title: 'RozgarPe App',
    description:
      'A two-sided mobile marketplace that connects employers with domestic service professionals for long-term hiring. The Flutter app integrates with Go (Gin) REST APIs and a PostgreSQL backend for hiring, transactions, and compensation workflows.',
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
      'Built an AI-powered audit platform for MPLADS infrastructure spending, with REST APIs and interactive GIS heatmaps that show risk across 543 Lok Sabha constituencies. Used XGBoost for predictive modeling, Isolation Forest for anomaly detection, and SHAP to explain model outputs. Added FFT-based image forensics and geospatial clustering.',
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
      'Built and deployed a campus marketplace and flatmate finder with Flutter, Go, and PostgreSQL. Implemented real-time WebSocket messaging, JWT authentication, student email verification, and direct uploads to S3-compatible storage via presigned URLs. Deployed the Dockerized backend on Render and added offline-first caching and support for 11 languages.',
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
      'Developed a full-stack academic dashboard for tracking assignments and exams and accessing study resources. Connected the React frontend to Java and Spring Boot REST APIs backed by a MySQL schema normalized to third normal form (3NF).',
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
      'Built and deployed a college discovery platform covering 15+ colleges and 50+ courses. Students can search, filter, and compare colleges side by side using JEE cutoffs, placement statistics, and rankings. Designed a 10-table PostgreSQL schema with Prisma, implemented seven REST API routes, and integrated NextAuth.js authentication.',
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
