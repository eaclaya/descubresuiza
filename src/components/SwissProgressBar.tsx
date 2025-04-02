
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
    <div className={`relative w-full h-2 bg-gray-100 ${className}`}>
      <motion.div
        className="absolute top-0 left-0 right-0 bottom-0 bg-red-600 origin-left"
        style={{ scaleX }}
      />
      {/* Swiss cross marker */}
      <div className="absolute right-1 top-1/2 transform -translate-y-1/2 w-4 h-4 pointer-events-none">
        <div className="relative w-full h-full">
          <div className="absolute top-0 left-1/3 w-1/3 h-full bg-white" />
          <div className="absolute top-1/3 left-0 w-full h-1/3 bg-white" />
        </div>
      </div>
      {/* Subtle line markers */}
      <div className="absolute top-0 left-1/4 w-px h-full bg-white/30" />
      <div className="absolute top-0 left-1/2 w-px h-full bg-white/30" />
      <div className="absolute top-0 left-3/4 w-px h-full bg-white/30" />
    </div>
  );
};

export default SwissProgressBar;
