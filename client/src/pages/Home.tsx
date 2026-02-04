import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Github, Linkedin, Mail, Phone, MapPin, 
  Terminal, ShieldCheck, Cpu, Code2, Send,
  Download, ChevronDown
} from "lucide-react";
import { SiPython, SiGo, SiDocker, SiKubernetes, SiGooglecloud, SiMysql, SiPytorch, SiTensorflow } from "react-icons/si";
import { FaAws } from "react-icons/fa";
import { insertMessageSchema, type InsertMessage } from "@shared/schema";
import { useSubmitContact } from "@/hooks/use-contact";
import { useToast } from "@/hooks/use-toast";
import { Link } from "wouter";

// Components
import ParticleBackground from "@/components/ParticleBackground";
import CinematicIntro from "@/components/CinematicIntro";
import GlitchText from "@/components/GlitchText";
import SectionHeading from "@/components/SectionHeading";
import ProjectCard from "@/components/ProjectCard";
import SkillBar from "@/components/SkillBar";

// UI
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";

export default function Home() {
  const [showIntro, setShowIntro] = useState(true);
  const { toast } = useToast();
  const contactMutation = useSubmitContact();

  const form = useForm<InsertMessage>({
    resolver: zodResolver(insertMessageSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  const onSubmit = (data: InsertMessage) => {
    contactMutation.mutate(data, {
      onSuccess: () => {
        toast({
          title: "Message Transmitted",
          description: "Data packet received successfully. I will respond shortly.",
          className: "bg-black border-primary text-primary font-mono",
        });
        form.reset();
      },
      onError: (error) => {
        toast({
          title: "Transmission Failed",
          description: error.message,
          variant: "destructive",
        });
      },
    });
  };

  const skills = [
    { name: "Python", level: 95, icon: SiPython, color: "#3776AB" },
    { name: "Go (Golang)", level: 85, icon: SiGo, color: "#00ADD8" },
    { name: "Docker & Kubernetes", level: 80, icon: SiDocker, color: "#2496ED" },
    { name: "Cloud (AWS/Azure)", level: 75, icon: FaAws, color: "#FF9900" },
    { name: "AI/ML (YOLO/PyTorch)", level: 70, icon: SiPytorch, color: "#EE4C2C" },
    { name: "MySQL / SQL", level: 85, icon: SiMysql, color: "#4479A1" },
  ];

  const projects = [
    {
      title: "Zod Cloud",
      period: "2026 - Present",
      description: "Automated VPS hosting platform with TSX/Python backend and secure payment gateways. Features instant provisioning and containerized environments.",
      tags: ["Python", "TypeScript", "MySQL", "Automation"],
      links: { demo: "#" }
    },
    {
      title: "Roamy: AI Travel Assistant",
      period: "Jun 2025 - Dec 2025",
      description: "AI-powered travel planner utilizing Gemini API for NLP and Blockchain for a secure rewards ecosystem. Handles complex itinerary generation.",
      tags: ["AI/NLP", "Gemini API", "Blockchain", "Python"],
      links: { github: "#" }
    },
    {
      title: "Intelligent Surveillance",
      period: "Jan 2025 - Jun 2025",
      description: "Real-time object detection system using YOLOv8 and OpenCV. Optimized for edge devices with low-latency processing requirements.",
      tags: ["Computer Vision", "YOLOv8", "Python", "IoT"],
      links: { github: "#" }
    },
    {
      title: "Plant Disease Detection",
      period: "Sep 2025 - Dec 2025",
      description: "ML-based image classification system for early detection of crop diseases, helping farmers minimize yield loss.",
      tags: ["Machine Learning", "TensorFlow", "Image Processing"],
      links: { github: "#" }
    }
  ];

  if (showIntro) {
    return <CinematicIntro onComplete={() => setShowIntro(false)} />;
  }

  return (
    <div className="min-h-screen text-foreground relative selection:bg-primary selection:text-black">
      <ParticleBackground />
      
      {/* Navigation / Header */}
      <nav className="fixed top-0 w-full z-40 bg-background/80 backdrop-blur-md border-b border-white/10 px-6 py-4 flex justify-between items-center">
        <div className="text-xl font-display font-bold tracking-tighter">
          <span className="text-primary">&lt;</span>
          YASH_KUMAR
          <span className="text-primary">/&gt;</span>
        </div>
        
        <div className="hidden md:flex gap-8 font-mono text-sm">
          <a href="#about" className="hover:text-primary transition-colors">./ABOUT</a>
          <a href="#skills" className="hover:text-primary transition-colors">./SKILLS</a>
          <a href="#projects" className="hover:text-primary transition-colors">./PROJECTS</a>
          <a href="#contact" className="hover:text-primary transition-colors text-primary">./CONTACT</a>
        </div>

        <Link href="/resume">
          <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-black rounded-none cyber-button hidden sm:flex">
            <Download className="mr-2 h-4 w-4" /> RESUME.PDF
          </Button>
        </Link>
      </nav>

      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center relative pt-20 px-4">
        <div className="max-w-7xl mx-auto w-full grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-block px-3 py-1 mb-6 border border-primary/30 bg-primary/10 rounded-sm text-primary font-mono text-xs tracking-widest uppercase">
              System Online // Ready for deployment
            </div>
            
            <h1 className="text-5xl md:text-7xl font-display font-bold leading-tight mb-6">
              I BUILD <br />
              <GlitchText text="SCALABLE" className="text-primary" /> <br />
              SYSTEMS
            </h1>
            
            <p className="text-gray-400 text-lg mb-8 max-w-lg font-mono leading-relaxed">
              Python Developer, DevOps Engineer, and AI enthusiast crafting secure, automated, and intelligent solutions for the modern web.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#projects">
                <Button className="w-full sm:w-auto bg-primary text-black hover:bg-primary/80 rounded-none font-bold tracking-wider px-8 h-12 cyber-button">
                  VIEW PROTOCOLS
                </Button>
              </a>
              <a href="#contact">
                <Button variant="outline" className="w-full sm:w-auto border-white/20 hover:border-white text-white rounded-none font-mono px-8 h-12 cyber-button">
                  INITIATE COMMS
                </Button>
              </a>
            </div>
          </motion.div>

          <motion.div
            className="relative hidden md:block"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="relative z-10 p-8 glass-panel border border-primary/20 clip-path-slant">
              <div className="flex items-center gap-2 mb-4 border-b border-white/10 pb-2">
                <div className="w-3 h-3 rounded-full bg-red-500"/>
                <div className="w-3 h-3 rounded-full bg-yellow-500"/>
                <div className="w-3 h-3 rounded-full bg-green-500"/>
                <span className="ml-2 font-mono text-xs text-gray-500">profile.json</span>
              </div>
              <pre className="font-mono text-sm text-primary/80 overflow-hidden">
                <code>
{`{
  "name": "Yash Kumar",
  "role": "DevOps Engineer",
  "location": "India",
  "status": "Available",
  "security_clearance": "Level 4",
  "stack": [
    "Python",
    "Go",
    "AWS",
    "Kubernetes"
  ]
}`}
                </code>
              </pre>
            </div>
            
            {/* Decorative background elements */}
            <div className="absolute -top-10 -right-10 w-64 h-64 bg-primary/20 rounded-full blur-[100px] -z-10"></div>
            <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-accent/20 rounded-full blur-[100px] -z-10"></div>
          </motion.div>
        </div>

        <motion.div 
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-gray-500 animate-bounce"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          <ChevronDown size={32} />
        </motion.div>
      </section>

      {/* Stats / Info Bar */}
      <section className="border-y border-white/5 bg-black/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { label: "Experience", value: "3+ Yrs", icon: Terminal },
            { label: "Projects", value: "15+", icon: Code2 },
            { label: "Techniques", value: "DevOps/AI", icon: Cpu },
            { label: "Security", value: "Certified", icon: ShieldCheck },
          ].map((stat, i) => (
            <div key={i} className="flex items-center gap-4">
              <div className="p-3 bg-white/5 rounded text-primary">
                <stat.icon size={24} />
              </div>
              <div>
                <h4 className="text-2xl font-display font-bold text-white">{stat.value}</h4>
                <p className="text-xs font-mono text-gray-500 uppercase tracking-widest">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 px-4 relative overflow-hidden">
        <div className="max-w-4xl mx-auto">
          <SectionHeading title="About Me" subtitle="System Architecture" />
          
          <div className="glass-panel p-8 md:p-12 relative">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-secondary to-accent"></div>
            
            <p className="text-lg text-gray-300 leading-relaxed font-mono mb-6">
              <span className="text-primary text-xl font-bold">Hello, World. </span>
              I'm an aspiring DevOps Engineer and Full Stack Developer with a passion for building robust, scalable infrastructure.
            </p>
            
            <p className="text-gray-400 leading-relaxed mb-6">
              Currently pursuing my B.Tech in Computer Engineering at Vishwakarma University (CGPA 7.8), I bridge the gap between development and operations. My expertise spans from low-level systems programming in C/Go to high-level AI integrations using Python and Gemini.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
              <div className="flex items-center gap-3 text-sm font-mono text-gray-400">
                <MapPin size={16} className="text-secondary" />
                Ghaziabad, India
              </div>
              <div className="flex items-center gap-3 text-sm font-mono text-gray-400">
                <Mail size={16} className="text-secondary" />
                kumar.yash200430@gmail.com
              </div>
              <div className="flex items-center gap-3 text-sm font-mono text-gray-400">
                <Phone size={16} className="text-secondary" />
                +91 8448918860
              </div>
              <div className="flex items-center gap-3 text-sm font-mono text-gray-400">
                <Linkedin size={16} className="text-secondary" />
                <a href="https://linkedin.com/in/codewithzodi" className="hover:text-white transition-colors">linkedin.com/in/codewithzodi</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-24 px-4 bg-white/5 relative">
        <div className="max-w-6xl mx-auto">
          <SectionHeading title="System Load" subtitle="Technical Proficiency" align="right" />
          
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-xl font-display font-bold mb-8 text-white flex items-center gap-2">
                <Terminal className="text-primary" /> 
                CORE MODULES
              </h3>
              {skills.slice(0, 3).map((skill, i) => (
                <SkillBar key={i} {...skill} />
              ))}
            </div>
            
            <div>
              <h3 className="text-xl font-display font-bold mb-8 text-white flex items-center gap-2">
                <Cpu className="text-accent" /> 
                ADVANCED SYSTEMS
              </h3>
              {skills.slice(3, 6).map((skill, i) => (
                <SkillBar key={i} {...skill} />
              ))}
            </div>
          </div>

          {/* Additional Skills Grid */}
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4">
            {["Git & GitHub", "VS Code", "Power BI", "Tableau", "Pterodactyl", "Linux Administration", "CI/CD Pipelines", "Network Security"].map((item, i) => (
              <motion.div 
                key={i}
                className="bg-card border border-white/10 p-4 text-center hover:border-primary/50 transition-colors"
                whileHover={{ y: -5 }}
              >
                <span className="font-mono text-sm text-gray-400">{item}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <SectionHeading title="Deployed Protocols" subtitle="Featured Projects" align="center" />
          
          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, i) => (
              <ProjectCard key={i} project={{...project, index: i}} />
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-4 relative overflow-hidden">
        {/* Background Grid */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCI+CjxwYXRoIGQ9Ik0wIDQwaDQwVjBIMHY0MHptMS0xaDM4VjFHMXYzOHoiIGZpbGw9IiMzMzMiIGZpbGwtb3BhY2l0eT0iMC4xIiAvPgo8L3N2Zz4=')] opacity-20 pointer-events-none"></div>

        <div className="max-w-4xl mx-auto relative z-10">
          <SectionHeading title="Uplink" subtitle="Establish Connection" />

          <div className="grid md:grid-cols-5 gap-8">
            {/* Contact Info */}
            <div className="md:col-span-2 space-y-6">
              <div className="glass-panel p-6 border-l-4 border-primary">
                <h4 className="text-white font-bold mb-2">Direct Line</h4>
                <p className="text-gray-400 font-mono text-sm">+91 8448918860</p>
              </div>
              
              <div className="glass-panel p-6 border-l-4 border-accent">
                <h4 className="text-white font-bold mb-2">Electronic Mail</h4>
                <p className="text-gray-400 font-mono text-sm break-all">kumar.yash200430@gmail.com</p>
              </div>

              <div className="flex gap-4 pt-4">
                <a href="https://github.com" target="_blank" className="bg-white/10 p-3 rounded hover:bg-white/20 hover:text-primary transition-all">
                  <Github size={24} />
                </a>
                <a href="https://linkedin.com/in/codewithzodi" target="_blank" className="bg-white/10 p-3 rounded hover:bg-white/20 hover:text-primary transition-all">
                  <Linkedin size={24} />
                </a>
              </div>
            </div>

            {/* Form */}
            <div className="md:col-span-3 glass-panel p-8">
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-primary font-mono uppercase text-xs">Identity</FormLabel>
                        <FormControl>
                          <Input 
                            placeholder="ENTER NAME" 
                            {...field} 
                            className="bg-black/50 border-white/10 focus:border-primary rounded-none font-mono text-white h-12"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-primary font-mono uppercase text-xs">Frequency (Email)</FormLabel>
                        <FormControl>
                          <Input 
                            placeholder="ENTER EMAIL" 
                            {...field} 
                            className="bg-black/50 border-white/10 focus:border-primary rounded-none font-mono text-white h-12"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-primary font-mono uppercase text-xs">Data Packet (Message)</FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="TYPE MESSAGE..." 
                            {...field} 
                            className="bg-black/50 border-white/10 focus:border-primary rounded-none font-mono text-white min-h-[150px]"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Button 
                    type="submit" 
                    disabled={contactMutation.isPending}
                    className="w-full bg-primary text-black hover:bg-primary/80 font-bold tracking-widest rounded-none h-12 cyber-button"
                  >
                    {contactMutation.isPending ? "TRANSMITTING..." : "TRANSMIT DATA"} 
                    <Send className="ml-2 w-4 h-4" />
                  </Button>
                </form>
              </Form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-8 bg-black">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center text-xs font-mono text-gray-600">
          <p>&copy; 2026 YASH KUMAR // ALL RIGHTS RESERVED</p>
          <p className="mt-2 md:mt-0">SYSTEM STATUS: ONLINE // V2.4.1</p>
        </div>
      </footer>
    </div>
  );
}
