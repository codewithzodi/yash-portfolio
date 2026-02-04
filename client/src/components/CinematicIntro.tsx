import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface CinematicIntroProps {
  onComplete: () => void;
}

const commands = [
  "> INITIALIZING KERNEL...",
  "> LOADING MODULES: [PYTHON, GO, AI, DEVOPS]",
  "> ESTABLISHING SECURE CONNECTION...",
  "> DECRYPTING PROFILE DATA...",
  "> ACCESS GRANTED: YASH KUMAR",
];

export default function CinematicIntro({ onComplete }: CinematicIntroProps) {
  const [currentLine, setCurrentLine] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    if (currentLine < commands.length) {
      const timeout = setTimeout(() => {
        setCurrentLine((prev) => prev + 1);
      }, 600);
      return () => clearTimeout(timeout);
    } else {
      const timeout = setTimeout(() => {
        setIsComplete(true);
        setTimeout(onComplete, 800); // Allow exit animation
      }, 800);
      return () => clearTimeout(timeout);
    }
  }, [currentLine, onComplete]);

  return (
    <AnimatePresence>
      {!isComplete && (
        <motion.div
          className="fixed inset-0 z-50 bg-black flex items-center justify-center font-mono text-green-500 p-4"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }}
          transition={{ duration: 0.8 }}
        >
          <div className="max-w-2xl w-full">
            <div className="mb-4 border-b border-green-500/30 pb-2 flex justify-between">
              <span>TERMINAL_BOOT_SEQ_V2.0</span>
              <span>STATUS: ONLINE</span>
            </div>
            
            <div className="space-y-2 h-64 overflow-hidden">
              {commands.slice(0, currentLine + 1).map((cmd, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className={i === commands.length - 1 ? "text-primary text-glow" : "opacity-70"}
                >
                  {cmd}
                  {i === currentLine && i < commands.length - 1 && (
                    <span className="inline-block w-2 h-4 bg-green-500 ml-2 animate-pulse" />
                  )}
                </motion.div>
              ))}
            </div>

            <motion.div 
              className="mt-8 h-1 bg-gray-800 rounded-full overflow-hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <motion.div 
                className="h-full bg-primary box-shadow-[0_0_10px_#00f3ff]"
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: commands.length * 0.6, ease: "linear" }}
              />
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
