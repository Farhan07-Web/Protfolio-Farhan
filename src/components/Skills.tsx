import React from 'react';
import { motion } from 'motion/react';
import { 
  Shield, Globe, Network, Cpu, Lock, Terminal, 
  Search, Cloud, Database, Layout, Eye, Zap,
  Server, Smartphone, Binary, Briefcase
} from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      title: 'CORE_SECURITY',
      skills: [
        { name: 'Network Security', icon: Network, level: 85 },
        { name: 'Ethical Hacking', icon: Terminal, level: 90 },
        { name: 'Pentesting', icon: Shield, level: 80 },
        { name: 'Web Security', icon: Globe, level: 85 },
      ]
    },
    {
      title: 'TECHNICAL_STACK',
      skills: [
        { name: 'Linux Operations', icon: Cpu, level: 95 },
        { name: 'Python Scripting', icon: Binary, level: 80 },
        { name: 'React.js Development', icon: Layout, level: 90 },
        { name: 'Node.js Backend', icon: Server, level: 75 },
      ]
    },
    {
      title: 'SPECIALIZED_FIELDS',
      skills: [
        { name: 'Digital Forensics', icon: Search, level: 70 },
        { name: 'Cloud Security', icon: Cloud, level: 75 },
        { name: 'AI Security Systems', icon: Zap, level: 80 },
        { name: 'Database Security', icon: Database, level: 85 },
      ]
    }
  ];

  const tools = [
    'Kali Linux', 'Wireshark', 'Burp Suite', 'Metasploit', 
    'Nmap', 'Splunk', 'Nessus', 'Docker', 'AWS'
  ];

  return (
    <section id="skills" className="py-24 bg-black/40">
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center mb-20">
          <div className="inline-block px-4 py-1 rounded-sm bg-white/5 border-l-2 border-cyan-blue font-mono text-[10px] tracking-widest text-white/60 mb-4 uppercase">
            02_SKILL_ARCHIVE
          </div>
          <h2 className="font-orbitron font-bold text-4xl text-center">
            TECHNICAL <span className="text-cyan-blue">ARSENAL</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {skillCategories.map((category, catIdx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: catIdx * 0.2 }}
              className="space-y-6"
            >
              <h3 className="font-mono text-xs font-bold text-cyan-blue tracking-[0.3em] pl-2 border-l border-cyan-blue/30 uppercase">
                {category.title}
              </h3>

              <div className="space-y-4">
                {category.skills.map((skill, skillIdx) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: catIdx * 0.2 + skillIdx * 0.1 }}
                    className="p-4 glass-card rounded-lg relative group overflow-hidden"
                  >
                    <div className="flex items-center justify-between mb-3 relative z-10">
                      <div className="flex items-center gap-3">
                        <skill.icon className="w-5 h-5 text-cyan-blue" />
                        <span className="font-space text-sm font-medium">{skill.name}</span>
                      </div>
                      <span className="font-mono text-[10px] text-white/40">{skill.level}%</span>
                    </div>

                    <div className="relative h-1 bg-white/5 rounded-full overflow-hidden z-10">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: catIdx * 0.2 + skillIdx * 0.1 }}
                        className="h-full bg-gradient-to-r from-cyan-blue to-purple-accent"
                      />
                    </div>

                    {/* Hover Glow Effect */}
                    <div className="absolute inset-0 bg-cyan-blue/0 group-hover:bg-cyan-blue/5 transition-colors" />
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Tools Marquee/Grid */}
        <div className="mt-24 pt-16 border-t border-white/5 overflow-hidden">
          <div className="flex flex-col items-center mb-10">
            <span className="font-mono text-[10px] text-white/30 tracking-[0.4em] uppercase mb-6">SECURITY_TOOLS_TRUSTED</span>
            <div className="flex flex-wrap justify-center gap-4">
              {tools.map((tool, idx) => (
                <motion.div
                  key={tool}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.05 }}
                  whileHover={{ y: -5, backgroundColor: 'rgba(0, 229, 255, 0.1)', borderColor: 'rgba(0, 229, 255, 0.5)' }}
                  className="px-6 py-3 border border-white/10 rounded-sm font-mono text-xs tracking-widest bg-white/5 cursor-default transition-all"
                >
                  <span className="text-white/70">{tool}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
