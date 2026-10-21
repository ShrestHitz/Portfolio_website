import { motion } from 'framer-motion';
import { fadeUpItem, sectionViewport, staggerContainer } from '../lib/motion';
import { SectionHeader } from './SectionHeader';

const education = [
  {
    institution: 'SRM Institute of Science and Technology',
    degree: 'B.Tech — Computer Science and Engineering',
    date: '2024 – 2028',
    location: 'Chennai, India',
    points: [
      'Focused on software development, data structures, algorithms, and system design.',
      'Actively building full-stack and backend projects alongside coursework.',
      'Member of university Self Defence Club (Boxing) and State-Level Badminton Player.',
    ],
  },
];

export function Education() {
  return (
    <section id="education" aria-labelledby="education-heading" className="scroll-mt-8">
      <SectionHeader title="Education" />
      <h2 id="education-heading" className="sr-only">
        Education
      </h2>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={sectionViewport}
        className="space-y-8"
      >
        {education.map((edu) => (
          <motion.div key={edu.institution} variants={fadeUpItem} className="space-y-3">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
              <div>
                <h3 className="text-sm font-medium text-foreground">{edu.institution}</h3>
                <p className="font-mono text-[11px] tracking-wide text-neutral-500 dark:text-neutral-400">
                  {edu.degree}
                </p>
              </div>
              <div className="text-right">
                <p className="font-mono text-[11px] tracking-wide text-neutral-400 dark:text-neutral-500">
                  {edu.date}
                </p>
                <p className="font-mono text-[11px] tracking-wide text-neutral-400 dark:text-neutral-500">
                  {edu.location}
                </p>
              </div>
            </div>

            <ul className="space-y-1.5">
              {edu.points.map((point) => (
                <li
                  key={point}
                  className="flex gap-2 text-[13px] leading-relaxed text-neutral-600 dark:text-neutral-400"
                >
                  <span className="mt-1.5 size-1 shrink-0 rounded-full bg-neutral-300 dark:bg-neutral-600" />
                  {point}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}