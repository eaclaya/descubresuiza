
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
    <div className={`relative w-full h-2 bg-gray-200 ${className}`}>
      <motion.div
        className="absolute top-0 left-0 right-0 bottom-0 bg-red-600 origin-left"
        style={{ scaleX }}
      />
      
      {/* Swiss cross marker that follows progress */}
      <motion.div 
        className="absolute top-1/2 transform -translate-y-1/2 w-5 h-5 pointer-events-none"
        style={{ 
          left: `calc(${scrollYProgress.get() * 100}%)`,
          translateX: "-50%",
        }}
        animate={{
          left: `${scrollYProgress.get() * 100}%`
        }}
      >
        <div className="relative w-full h-full bg-white rounded-sm shadow-md">
          <div className="absolute top-0 left-[40%] w-[20%] h-full bg-red-600" />
          <div className="absolute top-[40%] left-0 w-full h-[20%] bg-red-600" />
        </div>
      </motion.div>
      
      {/* Subtle line markers */}
      <div className="absolute top-0 left-1/4 w-px h-full bg-white/50" />
      <div className="absolute top-0 left-1/2 w-px h-full bg-white/50" />
      <div className="absolute top-0 left-3/4 w-px h-full bg-white/50" />
      
      {/* Percentage indicators */}
      <div className="absolute top-4 left-1/4 transform -translate-x-1/2 text-[10px] text-gray-500 select-none hidden sm:block">25%</div>
      <div className="absolute top-4 left-1/2 transform -translate-x-1/2 text-[10px] text-gray-500 select-none hidden sm:block">50%</div>
      <div className="absolute top-4 left-3/4 transform -translate-x-1/2 text-[10px] text-gray-500 select-none hidden sm:block">75%</div>
      <div className="absolute top-4 right-0 transform translate-x-0 text-[10px] text-gray-500 select-none hidden sm:block">100%</div>
    </div>
  );
};

export default SwissProgressBar;
