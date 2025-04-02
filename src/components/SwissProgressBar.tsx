
import { motion, useScroll, useSpring } from "framer-motion";

interface SwissProgressBarProps {
  className?: string;
}

export const SwissProgressBar = ({ className }: SwissProgressBarProps) => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className={`fixed top-16 z-50 w-full md:top-[6.25rem] ${className}`}>
      <div className="h-1 w-full bg-gray-200">
        <motion.div
          className="h-full bg-red-600 origin-left"
          style={{ scaleX }}
        />
      </div>
    </div>
  );
};

export default SwissProgressBar;
