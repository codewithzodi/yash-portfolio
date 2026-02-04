import { motion } from "framer-motion";
import type { IconType } from "react-icons";

interface SkillProps {
  name: string;
  level: number;
  icon: IconType;
  color: string;
}

export default function SkillBar({ name, level, icon: Icon, color }: SkillProps) {
  return (
    <div className="mb-6 group">
      <div className="flex justify-between items-center mb-2 font-mono text-sm uppercase">
        <div className="flex items-center gap-3 text-white group-hover:text-primary transition-colors">
          <Icon className="text-xl" style={{ color }} />
          <span className="tracking-wider">{name}</span>
        </div>
        <span className="text-primary/70">{level}%</span>
      </div>
      
      <div className="h-3 bg-white/5 rounded-none border border-white/10 overflow-hidden relative">
        {/* Background Grid */}
        <div className="absolute inset-0 opacity-20 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPgo8cmVjdCB3aWR0aD0iNCIgaGVpZ2h0PSI0IiBmaWxsPSIjZmZmIiAvPgo8L3N2Zz4=')] [mask-image:linear-gradient(to_right,white,transparent)]"></div>
        
        <motion.div 
          className="h-full relative"
          style={{ backgroundColor: color }}
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        >
          <div className="absolute inset-0 bg-white/20"></div>
          {/* Glare effect */}
          <div className="absolute top-0 right-0 bottom-0 w-1 bg-white/50 shadow-[0_0_10px_white]"></div>
        </motion.div>
      </div>
    </div>
  );
}
