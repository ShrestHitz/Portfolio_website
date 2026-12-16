import { motion } from "framer-motion";
import { useState } from "react";
import { fadeUpItem, hoverSpring, staggerContainer } from "../lib/motion";
import { ResumeModal } from "./ResumeModal";

const links = [
  { label: "Email", href: "mailto:shresthsudhanshu.11@gmail.com" },
  { label: "GitHub", href: "https://github.com/ShrestHitz" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/shresths04/" },
  { label: "X", href: "https://x.com/HitzDotExe" },
] as const;

export function Hero() {
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <header id="intro" className="scroll-mt-8 pt-5 pb-2 md:pt-8">
      <div className="flex items-stretch justify-start gap-16">
        {/* Left column — name, tagline, links */}
        <div className="flex flex-col">
          <h1 className="font-sans text-[8vw] font-semibold leading-[0.95] tracking-tight text-foreground sm:text-[48px] sm:leading-[48px]">
            Shresth Sudhanshu
          </h1>

          <p className="mt-8 max-w-xl font-mono text-[11px] leading-relaxed tracking-[0.08em] text-neutral-500 sm:mt-8 dark:text-neutral-400">
            CS Junior | Software Development & AI Enthusiast
          </p>

          <nav
            className="mt-6 font-mono text-[11px] uppercase tracking-[0.14em] text-foreground sm:mt-10"
            aria-label="Contact links and resume"
          >
            <motion.ul
              className="flex flex-wrap gap-x-8 gap-y-2"
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
            >
              {links.map(({ label, href }) => (
                <motion.li key={label} variants={fadeUpItem}>
                  <motion.a
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel={href.startsWith("http") ? "noreferrer" : undefined}
                    className="inline-block border-b border-transparent pb-0.5 transition-colors hover:border-neutral-400 hover:text-neutral-600 dark:hover:border-neutral-500 dark:hover:text-neutral-300"
                    whileHover={{ y: -1 }}
                    transition={hoverSpring}
                  >
                    {label}
                  </motion.a>
                </motion.li>
              ))}
              <motion.li variants={fadeUpItem}>
                <motion.button
                  type="button"
                  className="inline-block cursor-pointer border-b border-transparent bg-transparent p-0 pb-0.5 font-mono text-[11px] uppercase tracking-[0.14em] text-foreground transition-colors hover:border-neutral-400 hover:text-neutral-600 dark:hover:border-neutral-500 dark:hover:text-neutral-300"
                  aria-haspopup="dialog"
                  aria-expanded={resumeOpen}
                  aria-controls="resume-dialog"
                  whileHover={{ y: -1 }}
                  transition={hoverSpring}
                  onClick={() => setResumeOpen(true)}
                >
                  Resume
                </motion.button>
              </motion.li>
            </motion.ul>
          </nav>
        </div>

        {/* Right — profile photo */}
        <img
          src="/dp.jpeg"
          alt="Shresth Sudhanshu"
          className="w-[80px] sm:w-[150px] shrink-0 rounded-2xl object-cover object-top ring-1 ring-neutral-200 dark:ring-neutral-700"
        />
      </div>

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </header>
  );
}
