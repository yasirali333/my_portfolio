import { motion } from "framer-motion";
import SectionHeading from "../components/SectionHeading";
import useCountUp from "../hooks/useCountUp";
import { STATS } from "../constants/data";

function StatCard({ label, value, suffix }) {
  const { ref, value: current } = useCountUp(value);
  return (
    <div ref={ref} className="glass-card p-5 text-center">
      <p className="font-display font-bold text-3xl md:text-4xl gradient-text">
        {current}
        {suffix}
      </p>
      <p className="text-xs md:text-sm text-text-muted mt-1">{label}</p>
    </div>
  );
}

export default function About() {
  return (
    <section id="about" className="relative section-container">
      <SectionHeading eyebrow="About Me" title="The developer behind the code" />

      <div className="grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="relative"
        >
          <div className="relative rounded-3xl overflow-hidden glass-card p-3">
            <img
              src="https://placehold.co/560x420/0A0E0C/16C172?text=Working+Setup"
              alt="Yasir Ali working at a desk"
              className="w-full h-full object-cover rounded-2xl"
              loading="lazy"
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
        >
          <div className="glass-card p-8 mb-8">
            <p className="text-text-muted leading-relaxed">
              React-focused MERN Stack Developer with 2+ years of experience building
              production-ready web applications across climate tech, edtech, and real
              estate. Skilled in React.js, Next.js, TypeScript, Node.js, MongoDB, and
              Tailwind CSS. Passionate about building scalable, clean, and beautiful
              user experiences.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {STATS.map((stat) => (
              <StatCard key={stat.label} {...stat} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
