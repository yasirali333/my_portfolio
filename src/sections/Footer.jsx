import { motion } from "framer-motion";
import { NAV_LINKS, SOCIALS } from "../constants/data";

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 mt-10">
      <div className="section-container !py-14 grid md:grid-cols-3 gap-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="font-display font-bold text-xl mb-2">
            Yasir<span className="gradient-text"> Ali</span>
          </p>
          <p className="text-text-muted text-sm">
            React Developer building clean, scalable frontend experiences.
          </p>
          <br/>
          <span className="text-text-muted text-sm">
            Email: yasirsarki512@gmail.com
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <p className="text-sm font-semibold mb-4">Quick Links</p>
          <ul className="grid grid-cols-2 gap-2">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm text-text-muted hover:text-accent transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="md:text-right"
        >
          <p className="text-sm font-semibold mb-4">Let's Connect</p>
          <div className="flex md:justify-end gap-3">
            {SOCIALS.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="w-10 h-10 flex items-center justify-center rounded-full glass hover:border-accent/60 hover:text-accent transition-colors"
              >
                <social.icon size={16} />
              </a>
            ))}
          </div>
        </motion.div>
      </div>

      <div className="border-t border-white/5 py-6 text-center text-xs text-text-muted">
        © {new Date().getFullYear()} Yasir Ali. All rights reserved.
      </div>
    </footer>
  );
}
