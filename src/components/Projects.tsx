import { ProjectCard, type ProjectCardData } from './ProjectCard';
import { SectionHeader } from './SectionHeader';

const projects: ProjectCardData[] = [
  {
    id: '01',
    title: 'UniVerse',
    description:
      'A full-stack college discovery platform that enables Indian engineering aspirants to search, compare, and explore colleges using placement statistics, rankings, reviews, and real JEE cutoff data across 15+ colleges, 50+ courses, and 3 entrance exams. Includes a 10-table relational database, side-by-side comparison of up to 3 colleges across 10 metrics, and advanced filtering, search, sorting, and pagination capabilities.',
    tags: [
      'NEXT.JS 14',
      'TYPESCRIPT',
      'PRISMA ORM',
      'POSTGRESQL (NEON)',
      'NEXTAUTH.JS',
      'TAILWIND CSS',
    ],
    repoUrl: 'https://github.com/ShrestHitz/UniVerse-College-discovery-platform',
    liveUrl: 'https://uni-verse-college-discovery-platfor-orcin.vercel.app/',
    previewImage: '/universe-preview.png',
    previewLabel: 'APP PREVIEW',
    previewDeviceFrame: true,
},
  {
    id: '02',
    title: 'Shelves',
    description:
      'A full-stack academic management platform that helps students organize assignments, track exams, and access curated study resources in one place, streamlining academic workflows and reducing the need for multiple tools. Features a normalized MySQL database (up to 3NF), scalable REST APIs, and seamless frontend-backend integration for efficient data management and reliable performance.',
    tags: ['JAVA', 'SPRING BOOT', 'REACT', 'MYSQL', 'REST APIs', 'HTML/CSS'],
    repoUrl: 'https://github.com/ShrestHitz/Shelves',
    previewImage: '/shelves-preview.png',
    previewLabel: 'PROJECT SCREENSHOT',
    previewDeviceFrame: true,
  },
];

export function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-heading" className="scroll-mt-8">
      <SectionHeader title="Projects" />
      <h2 id="projects-heading" className="sr-only">
        Projects
      </h2>
      <div className="border-y border-neutral-200/80 dark:border-neutral-800/95">
        {projects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>
    </section>
  );
}
