import { motion } from "framer-motion";
import { HiOutlineAcademicCap } from "react-icons/hi";
import SectionHeading from "../components/SectionHeading";
import { EDUCATION } from "../constants/data";

export default function Education() {
  return (
    <section id="education" className="relative section-container">
      <SectionHeading eyebrow="Education" title="Academic background" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.6 }}
        className="max-w-xl mx-auto glass-card p-8 flex items-start gap-5"
      >
        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center shrink-0 shadow-glow">
          <HiOutlineAcademicCap size={26} className="text-white" />
        </div>
        <div>
          <p className="text-xs text-accent font-semibold tracking-wide mb-1">
            {EDUCATION.period}
          </p>
          <h3 className="font-display font-semibold text-lg">{EDUCATION.school}</h3>
          <p className="text-text-muted text-sm">{EDUCATION.degree}</p>
        </div>
      </motion.div>
    </section>
  );
}
