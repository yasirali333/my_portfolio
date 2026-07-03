import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

/**
 * Two-layer custom cursor: a tight dot and a lagging ring.
 * Hidden on touch devices automatically.
 */
export default function CursorFollower() {
  const [isTouch, setIsTouch] = useState(false);
  const [isPointer, setIsPointer] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 200, damping: 20, mass: 0.4 });
  const ringY = useSpring(y, { stiffness: 200, damping: 20, mass: 0.4 });

  useEffect(() => {
    setIsTouch(window.matchMedia("(pointer: coarse)").matches);

    const move = (e) => {
      x.set(e.clientX - 4);
      y.set(e.clientY - 4);
      const target = e.target;
      setIsPointer(!!target.closest("a, button, [role='button']"));
    };

    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, [x, y]);

  if (isTouch) return null;

  return (
    <>
      <motion.div
        aria-hidden="true"
        className="fixed top-0 left-0 w-2 h-2 rounded-full bg-accent z-[999] pointer-events-none mix-blend-difference"
        style={{ x, y }}
      />
      <motion.div
        aria-hidden="true"
        className="fixed top-0 left-0 rounded-full border border-accent/60 z-[998] pointer-events-none"
        style={{
          x: ringX,
          y: ringY,
          width: isPointer ? 48 : 28,
          height: isPointer ? 48 : 28,
          marginLeft: isPointer ? -20 : -10,
          marginTop: isPointer ? -20 : -10,
        }}
        transition={{ width: { duration: 0.2 }, height: { duration: 0.2 } }}
      />
    </>
  );
}
