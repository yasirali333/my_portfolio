import { motion } from "framer-motion";

/**
 * Consistent eyebrow + heading block used at the top of every section.
 */
export default function SectionHeading({ eyebrow, title, align = "center" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`mb-14 md:mb-20 ${align === "center" ? "text-center mx-auto" : "text-left"}`}
    >
      <span className={`eyebrow ${align === "center" ? "justify-center" : ""}`}>
        <span className="w-8 h-px bg-accent" />
        {eyebrow}
      </span>
      <h2 className="heading-lg">{title}</h2>
    </motion.div>
  );
}
