import { motion } from "framer-motion";
import { useState, useEffect } from "react";

interface GlitchTextProps {
  text: string;
  className?: string;
}

export default function GlitchText({ text, className = "" }: GlitchTextProps) {
  const [isGlitching, setIsGlitching] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsGlitching(true);
      setTimeout(() => setIsGlitching(false), 200);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className={`relative inline-block ${className}`}>
      <span className="relative z-10">{text}</span>
      {isGlitching && (
        <>
          <motion.span
            className="absolute top-0 left-0 -z-10 text-primary opacity-70 translate-x-[2px]"
            initial={{ x: 0 }}
            animate={{ x: 2, opacity: [0, 1, 0] }}
          >
            {text}
          </motion.span>
          <motion.span
            className="absolute top-0 left-0 -z-10 text-accent opacity-70 -translate-x-[2px]"
            initial={{ x: 0 }}
            animate={{ x: -2, opacity: [0, 1, 0] }}
          >
            {text}
          </motion.span>
        </>
      )}
    </div>
  );
}
