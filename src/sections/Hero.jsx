import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import Typed from "typed.js";
import { HiOutlineArrowDown, HiOutlineDownload } from "react-icons/hi";
import { SOCIALS, TYPED_ROLES } from "../constants/data";
import HeroDecor from "../components/HeroDecor";
import yasirPhoto from "../assets/yasir-photo.png";

export default function Hero() {
  const typedRef = useRef(null);

  useEffect(() => {
    const typed = new Typed(typedRef.current, {
      strings: TYPED_ROLES,
      typeSpeed: 45,
      backSpeed: 30,
      backDelay: 1400,
      loop: true,
      smartBackspace: true,
    });
    return () => typed.destroy();
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden bg-bg"
    >
      <div className="relative section-container !py-28 md:!py-0 grid md:grid-cols-2 gap-16 items-center w-full">
        {/* Left: text content */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative z-10"
        >
          <p className="eyebrow">
            <span className="w-8 h-px bg-accent" />
            Hello, I'm a
          </p>
          <h1 className="heading-xl mb-4">
            Frontend <span className="gradient-text">Engineer</span>
          </h1>
          <div className="text-lg md:text-xl font-display font-medium text-text-muted mb-6 h-7">
            <span ref={typedRef} className="text-white" />
          </div>
          <p className="text-text-muted leading-relaxed max-w-md mb-8">
            Hi, I'm Yasir Ali, a React-focused MERN stack developer based in
            Karachi. I build fast, clean, production-ready web apps —
            welcome to my portfolio.
          </p>

          <div className="flex flex-wrap items-center gap-4 mb-10">
            <a href="#projects" className="btn-primary">
              View Portfolio
            </a>
            <a href="/resume.pdf" download className="btn-outline">
              <HiOutlineDownload size={18} />
              Resume
            </a>
          </div>

          <div className="flex items-center gap-4">
            {SOCIALS.map((social, i) => (
              <motion.a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + i * 0.1 }}
                whileHover={{ y: -4, scale: 1.1 }}
                className="w-11 h-11 flex items-center justify-center rounded-full glass hover:border-accent/60 hover:shadow-glow-accent transition-all"
              >
                <social.icon size={18} />
              </motion.a>
            ))}
          </div>
        </motion.div>

        {/* Right: photo on a solid green rounded panel, reference-style */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: "easeOut", delay: 0.15 }}
          className="relative flex justify-center md:justify-end"
        >
          <div className="relative w-72 h-80 md:w-[26rem] md:h-[30rem]">
            {/* solid green panel, asymmetric rounded corner like the reference */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary to-secondary rounded-[2.5rem] rounded-tr-[6rem]" />

            <HeroDecor />

            {/* photo cutout, bleeding slightly above/below the panel */}
            <img
              src={yasirPhoto}
              alt="Portrait of Yasir Ali"
              className="absolute left-1/2 -translate-x-1/2 bottom-0 h-[105%] w-auto max-w-none object-contain drop-shadow-2xl"
              loading="eager"
            />

            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-6 -left-6 glass-card px-4 py-3 z-10"
            >
              <p className="text-xs text-text-muted">Currently at</p>
              <p className="text-sm font-semibold">SRP Technologies</p>
            </motion.div>
          </div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        aria-label="Scroll to About section"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-text-muted hover:text-accent transition-colors"
      >
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <HiOutlineArrowDown size={18} />
      </motion.a>
    </section>
  );
}
