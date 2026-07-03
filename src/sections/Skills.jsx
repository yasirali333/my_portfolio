import { motion } from "framer-motion";
import SectionHeading from "../components/SectionHeading";
import { SKILLS } from "../constants/data";

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.95 },
  visible: { opacity: 1, y: 0, scale: 1 },
};

function SkillGroup({ title, skills }) {
  return (
    <div>
      <h3 className="text-sm uppercase tracking-[0.25em] text-text-muted mb-6 text-center md:text-left">
        {title}
      </h3>
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4"
      >
        {skills.map((skill) => (
          <motion.div
            key={skill.name}
            variants={cardVariants}
            whileHover={{ y: -6, scale: 1.04 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="glass-card flex flex-col items-center justify-center gap-3 py-6 px-4 hover:border-accent/50 hover:shadow-glow-accent transition-shadow"
          >
            <skill.icon size={28} className="text-accent" />
            <span className="text-sm font-medium text-center">{skill.name}</span>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="relative section-container">
      <SectionHeading eyebrow="Skills" title="Tools I build with every day" />
      <div className="space-y-16">
        {Object.entries(SKILLS).map(([category, list]) => (
          <SkillGroup key={category} title={category} skills={list} />
        ))}
      </div>
    </section>
  );
}
