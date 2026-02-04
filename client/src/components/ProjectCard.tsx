import { motion } from "framer-motion";
import { ExternalLink, Github, Layers } from "lucide-react";
import { useState } from "react";

interface ProjectProps {
  title: string;
  period: string;
  description: string;
  tags: string[];
  links?: {
    demo?: string;
    github?: string;
  };
  index: number;
}

export default function ProjectCard({ project }: { project: ProjectProps }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      className="relative group"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: project.index * 0.1 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="absolute -inset-0.5 bg-gradient-to-r from-primary via-accent to-secondary rounded opacity-20 group-hover:opacity-75 blur transition duration-500"></div>
      
      <div className="relative h-full bg-card border border-white/10 p-6 flex flex-col justify-between overflow-hidden">
        {/* Corner Accents */}
        <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-primary opacity-50 group-hover:opacity-100 transition-opacity"></div>
        <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-primary opacity-50 group-hover:opacity-100 transition-opacity"></div>
        
        {/* Content */}
        <div>
          <div className="flex justify-between items-start mb-4">
            <h3 className="text-xl font-bold font-display text-white group-hover:text-primary transition-colors">
              {project.title}
            </h3>
            <span className="text-xs font-mono text-muted-foreground bg-white/5 px-2 py-1 rounded">
              {project.period}
            </span>
          </div>
          
          <p className="text-gray-400 mb-6 text-sm leading-relaxed font-mono">
            {project.description}
          </p>
        </div>

        <div>
          <div className="flex flex-wrap gap-2 mb-6">
            {project.tags.map((tag, i) => (
              <span 
                key={i} 
                className="text-xs font-mono px-2 py-1 bg-primary/10 text-primary border border-primary/20 rounded-sm"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="flex gap-4 pt-4 border-t border-white/10">
            {project.links?.github && (
              <a href="#" className="text-white hover:text-primary transition-colors flex items-center gap-2 text-sm uppercase font-bold tracking-wider">
                <Github size={16} /> Code
              </a>
            )}
            {project.links?.demo && (
              <a href="#" className="text-white hover:text-secondary transition-colors flex items-center gap-2 text-sm uppercase font-bold tracking-wider">
                <ExternalLink size={16} /> Live Demo
              </a>
            )}
            {!project.links && (
               <span className="text-muted-foreground flex items-center gap-2 text-sm uppercase font-bold tracking-wider cursor-not-allowed">
                 <Layers size={16} /> Internal
               </span>
            )}
          </div>
        </div>

        {/* Scanline effect on hover */}
        {isHovered && (
          <motion.div
            className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent pointer-events-none"
            initial={{ top: "-100%" }}
            animate={{ top: "200%" }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
          />
        )}
      </div>
    </motion.div>
  );
}
