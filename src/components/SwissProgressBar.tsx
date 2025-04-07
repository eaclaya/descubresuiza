
import { useState, useEffect } from "react";

const SwissProgressBar = () => {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const updateScrollProgress = () => {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollTop = window.scrollY;
      const progress = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;
      setScrollProgress(progress);
    };

    window.addEventListener("scroll", updateScrollProgress);
    return () => window.removeEventListener("scroll", updateScrollProgress);
  }, []);

  return (
    <div className="h-1 bg-white w-full fixed z-40">
      <div 
        className="h-full bg-red-600" 
        style={{ width: `${scrollProgress}%` }} 
      />
    </div>
  );
};

export default SwissProgressBar;
