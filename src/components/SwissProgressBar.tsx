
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
    <div className={`fixed top-0 left-0 right-0 z-50 ${className}`}>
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
