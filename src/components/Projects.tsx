import React, { useState } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'motion/react';
import { ExternalLink, Github, Monitor, Shield, AlertTriangle, Cpu, Database, Eye, Target, Search, Lock, ChevronRight } from 'lucide-react';
import { cn } from '../lib/utils';

const Projects = () => {
  const [filter, setFilter] = useState('ALL');

  const categories = ['ALL', 'AI_SECURITY', 'WEB_SEC', 'NET_TRAFFIC', 'BLOCKCHAIN'];

  const projects = [
    {
      id: 1,
      title: 'NeuralSentinel AI',
      category: 'AI_SECURITY',
      description: 'Advanced machine learning model to detect real-time anomalies in network traffic and identify potential zero-day exploits using neural synthesis.',
      tags: ['Python', 'TensorFlow', 'Scapy'],
      threatLevel: 'CRITICAL',
      icon: <Target className="w-10 h-10 text-neon-green" />,
      github: '#',
      demo: '#'
    },
    {
      id: 2,
      title: 'Network Traffic Analyzer',
      category: 'NET_TRAFFIC',
      description: 'Deep packet inspection tool built to visualize and analyze protocol-level data, identifying SQL injection and XSS through forensic mapping.',
      tags: ['React', 'Node.js', 'D3.js'],
      threatLevel: 'HIGH',
      icon: <Activity className="w-10 h-10 text-cyan-blue" />,
      github: '#',
      demo: '#'
    },
    {
      id: 3,
      title: 'Decentralized Vault',
      category: 'BLOCKCHAIN',
      description: 'Zero-knowledge encryption platform for institutional asset management, featuring multi-sig authorization and hardware security module integration.',
      tags: ['Solidity', 'Ethereum', 'Web3.js'],
      threatLevel: 'SECURE',
      icon: <Lock className="w-10 h-10 text-purple-accent" />,
      github: '#',
      demo: '#'
    },
    {
      id: 4,
      title: 'Face Recognition Security',
      category: 'AI_SECURITY',
      description: 'Biometric authentication system utilizing CNN architectures for high-precision access control in restricted high-security environments.',
      tags: ['OpenCV', 'PyTorch', 'FastAPI'],
      threatLevel: 'MEDIUM',
      icon: <Eye className="w-10 h-10 text-neon-green" />,
      github: '#',
      demo: '#'
    },
    {
      id: 5,
      title: 'CyberReach OSINT',
      category: 'WEB_SEC',
      description: 'Automated open-source intelligence gathering tool designed for forensic investigations and digital footprint reconnaissance across decentralized web.',
      tags: ['Typescript', 'ElasticSearch', 'Neo4j'],
      threatLevel: 'MONITOR',
      icon: <Search className="w-10 h-10 text-cyan-blue" />,
      github: '#',
      demo: '#'
    },
    {
      id: 6,
      title: 'Secure Web Auth (FIDO2)',
      category: 'WEB_SEC',
      description: 'Implementation of passwordless authentication using FIDO2/WebAuthn protocols, effectively eliminating the risk of credential stuffing.',
      tags: ['Go', 'TypeScript', 'Redis'],
      threatLevel: 'SECURE',
      icon: <Shield className="w-10 h-10 text-purple-accent" />,
      github: '#',
      demo: '#'
    }
  ];

  const filteredProjects = filter === 'ALL' 
    ? projects 
    : projects.filter(p => p.category === filter);

  return (
    <section id="projects" className="py-32 relative bg-[#050816] overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-neon-green/5 blur-[150px] rounded-full -translate-x-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-accent/5 blur-[150px] rounded-full translate-x-1/2" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <div className="flex items-center gap-4">
               <div className="w-12 h-[1px] bg-neon-green" />
               <span className="font-mono text-neon-green text-[10px] tracking-[0.4em] uppercase">Operations_Ledger</span>
            </div>
            <h2 className="font-orbitron font-black text-5xl md:text-7xl tracking-tighter">
              ACTIVE_PROJECTS<span className="text-neon-green">:</span>
            </h2>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-wrap gap-2"
          >
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={cn(
                  "px-6 py-3 font-orbitron text-[10px] font-bold tracking-widest rounded-xl transition-all border",
                  filter === cat 
                  ? 'bg-neon-green text-black border-neon-green shadow-[0_0_20px_rgba(0,255,157,0.3)]' 
                  : 'bg-white/5 text-white/40 border-white/5 hover:border-white/10'
                )}
              >
                {cat}
              </button>
            ))}
          </motion.div>
        </div>

        <motion.div 
          layout
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-10"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <ProjectCard key={project.id} project={project} index={idx} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

const ProjectCard = ({ project, index }: any) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  
  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);
  
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      layout
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group perspective-1000"
    >
      <div className="glass-card p-0 rounded-[2.5rem] h-full overflow-hidden flex flex-col relative border border-white/5 bg-[#0a0f1d]/40 hover:border-neon-green/30 transition-all duration-500">
        {/* Spotlight Effect */}
        <div className="absolute inset-0 spotlight opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
        
        {/* Card Header Illustration Area */}
        <div className="h-48 bg-[#0d1222]/80 relative overflow-hidden">
           <div className="absolute inset-0 opacity-10 group-hover:opacity-20 transition-opacity">
              <div className="absolute inset-0 bg-[linear-gradient(45deg,#00ff9d_1px,transparent_1px),linear-gradient(-45deg,#00e5ff_1px,transparent_1px)] bg-[size:24px_24px]" />
           </div>
           
           <div className="absolute inset-0 flex items-center justify-center translate-z-[50px]">
              <div className="p-7 rounded-[2rem] bg-cyber-bg/50 border border-white/5 backdrop-blur-md group-hover:scale-110 group-hover:border-neon-green/20 transition-all duration-700 shadow-2xl">
                 {project.icon}
              </div>
           </div>

           {/* Threat Badge */}
           <div className="absolute top-6 right-6">
              <div className={cn(
                "px-3 py-1 rounded-lg text-[8px] font-mono font-bold tracking-[0.2em] border backdrop-blur-md",
                project.threatLevel === 'CRITICAL' ? "text-red-alert border-red-alert/50 bg-red-alert/5" : 
                project.threatLevel === 'SECURE' ? "text-neon-green border-neon-green/50 bg-neon-green/5 shadow-[0_0_10px_#00ff9d20]" : 
                "text-cyan-blue border-cyan-blue/50 bg-cyan-blue/5"
              )}>
                {project.threatLevel}
              </div>
           </div>
        </div>

        {/* Content */}
        <div className="p-8 flex-1 flex flex-col relative z-20">
          <div className="mb-6">
             <div className="flex items-center gap-2 mb-3">
                <span className="font-mono text-[9px] text-white/30 tracking-[.4em] uppercase">[{project.category}]</span>
                <div className="h-[1px] flex-1 bg-white/5 group-hover:bg-neon-green/20 transition-colors" />
             </div>
             <h3 className="font-orbitron font-black text-2xl group-hover:text-neon-green transition-colors mb-4 tracking-tight leading-none">
               {project.title}
             </h3>
             <div className="flex flex-wrap gap-2">
                {project.tags.map(tag => (
                  <span key={tag} className="font-mono text-[9px] text-white/40 tracking-widest px-3 py-1.5 bg-white/5 rounded-lg border border-white/5 group-hover:border-white/10 transition-colors">
                    #{tag}
                  </span>
                ))}
             </div>
          </div>

          <p className="text-white/40 font-space text-base mb-10 line-clamp-3 group-hover:text-white/60 transition-colors leading-relaxed">
            {project.description}
          </p>

          <div className="mt-auto pt-8 border-t border-white/5 flex items-center justify-between">
            <motion.a 
              href={project.github}
              whileHover={{ scale: 1.1, x: 5 }}
              className="flex items-center gap-3 font-mono text-[11px] font-bold tracking-widest text-neon-green group-hover:text-cyan-blue transition-colors"
            >
              EXECUTE_ACCESS <ChevronRight className="w-4 h-4" />
            </motion.a>
            <div className="flex gap-2">
               <div className="w-2.5 h-2.5 rounded-full bg-white/5 border border-white/5 group-hover:bg-neon-green/30 transition-colors" />
               <div className="w-2.5 h-2.5 rounded-full bg-white/5 border border-white/5 group-hover:bg-cyan-blue/30 transition-colors delay-75" />
            </div>
          </div>
        </div>
        
        {/* Animated Corner Border */}
        <div className="absolute top-0 right-0 w-20 h-20 pointer-events-none overflow-hidden">
           <div className="absolute top-6 right-6 w-16 h-16 border-t-[1px] border-r-[1px] border-white/10 rounded-tr-3xl group-hover:border-neon-green/40 transition-colors" />
        </div>

        {/* Scanline Overlay */}
        <div className="absolute inset-0 pointer-events-none opacity-[0.02] group-hover:opacity-[0.05] transition-opacity bg-[linear-gradient(transparent_0%,rgba(0,255,157,0.2)_50%,transparent_100%)] bg-[length:100%_4px] animate-scan" />
      </div>
    </motion.div>
  );
}

const Activity = ({ className }: { className?: string }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 12h-4l-3 9L9 3l-3 9H2"/>
  </svg>
);

export default Projects;
