import { motion } from "framer-motion";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  align?: "left" | "center" | "right";
}

export default function SectionHeading({ title, subtitle, align = "left" }: SectionHeadingProps) {
  const alignment = align === "center" ? "items-center text-center" : align === "right" ? "items-end text-right" : "items-start text-left";
  
  return (
    <motion.div 
      className={`flex flex-col ${alignment} mb-12 relative`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white uppercase relative z-10">
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent text-glow">
          {title.charAt(0)}
        </span>
        {title.slice(1)}
      </h2>
      
      {subtitle && (
        <p className="mt-2 text-primary/70 font-mono text-sm tracking-widest uppercase">
          // {subtitle}
        </p>
      )}

      {/* Decorative line */}
      <div className="h-1 w-24 bg-gradient-to-r from-primary to-transparent mt-4" />
      
      {/* Background decoration */}
      <div className="absolute -top-6 -z-10 opacity-5 select-none text-8xl font-display font-black text-white whitespace-nowrap">
        {title}
      </div>
    </motion.div>
  );
}
