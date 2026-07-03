import { motion, AnimatePresence } from "framer-motion";

/**
 * Full-screen loader shown before the app content mounts.
 * `visible` is controlled from App.jsx on a short timer / load event.
 */
export default function LoadingScreen({ visible }) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          className="fixed inset-0 z-[999] bg-bg flex flex-col items-center justify-center gap-6"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="relative w-20 h-20 flex items-center justify-center"
          >
            <motion.span
              className="absolute inset-0 rounded-full border-2 border-t-primary border-r-secondary border-b-accent border-l-transparent"
              animate={{ rotate: 360 }}
              transition={{ duration: 1.2, repeat: Infinity, ease: "linear" }}
            />
            <span className="font-display font-bold text-xl gradient-text">YA</span>
          </motion.div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-text-muted text-sm tracking-[0.3em] uppercase"
          >
            Loading Experience
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
