import { motion } from "framer-motion";
import SectionHeading from "../components/SectionHeading";
import { EXPERIENCE } from "../constants/data";

export default function Experience() {
  return (
    <section id="experience" className="relative section-container">
      <SectionHeading eyebrow="Experience" title="Where I've grown as an engineer" />

      <div className="relative max-w-3xl mx-auto">
        {/* vertical line */}
        <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-secondary to-accent md:-translate-x-1/2" />

        <div className="space-y-12">
          {EXPERIENCE.map((job, i) => {
            const isLeft = i % 2 === 0;
            return (
              <motion.div
                key={job.company}
                initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className={`relative pl-12 md:pl-0 md:w-1/2 ${
                  isLeft ? "md:pr-12 md:ml-0" : "md:pl-12 md:ml-auto"
                }`}
              >
                <span
                  className={`absolute left-4 md:left-auto top-1.5 w-3 h-3 rounded-full bg-accent shadow-glow-accent -translate-x-1/2 md:translate-x-0 ${
                    isLeft ? "md:-right-1.5" : "md:-left-1.5"
                  }`}
                />
                <div className="glass-card p-6 hover:border-accent/40 transition-colors">
                  <p className="text-xs text-accent font-semibold tracking-wide mb-1">
                    {job.period}
                  </p>
                  <h3 className="font-display font-semibold text-lg">{job.role}</h3>
                  <p className="text-text-muted text-sm mb-4">{job.company}</p>
                  <ul className="space-y-2">
                    {job.highlights.map((point) => (
                      <li key={point} className="text-sm text-text-muted flex gap-2">
                        <span className="text-accent mt-1.5 w-1 h-1 rounded-full bg-accent shrink-0" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
