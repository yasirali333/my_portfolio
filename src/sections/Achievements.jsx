import { motion } from "framer-motion";
import { HiOutlineSparkles } from "react-icons/hi";
import SectionHeading from "../components/SectionHeading";
import { ACHIEVEMENTS } from "../constants/data";

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

export default function Achievements() {
  return (
    <section id="achievements" className="relative section-container">
      <SectionHeading eyebrow="Achievements" title="Milestones along the way" />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {ACHIEVEMENTS.map((item) => (
          <motion.div
            key={item.title}
            variants={cardVariants}
            whileHover={{ y: -6 }}
            className="glass-card p-6 text-center hover:border-accent/40 transition-colors"
          >
            <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-gradient-to-br from-primary/30 to-accent/30 flex items-center justify-center">
              <HiOutlineSparkles size={22} className="text-accent" />
            </div>
            <h3 className="font-semibold text-sm mb-2">{item.title}</h3>
            <p className="text-xs text-text-muted leading-relaxed">{item.description}</p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
