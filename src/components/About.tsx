import React from 'react';
import { motion } from 'motion/react';
import { User, Target, Award, Code, Database, Globe, Radar } from 'lucide-react';

const About = () => {
  const stats = [
    { label: 'PROJECTS_COMPLETED', value: '15+', icon: Code },
    { label: 'CERTIFICATIONS', value: '8+', icon: Award },
    { label: 'CTF_SOLVED', value: '45+', icon: Target },
    { label: 'THREAT_REPORTS', value: '12+', icon: Radar },
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row items-center gap-16">
          {/* Profile Card */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="w-full md:w-1/3"
          >
            <div className="relative group">
              {/* Outer Glow */}
              <div className="absolute -inset-1 bg-gradient-to-r from-neon-green to-cyan-blue rounded-xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
              
              <div className="relative glass-card rounded-xl p-3 border border-white/10 aspect-[4/5] flex flex-col items-center justify-center overflow-hidden">
                <div className="w-full h-full relative border border-white/5 rounded-lg bg-black/40 flex items-center justify-center overflow-hidden">
                  <User className="w-32 h-32 text-white/10 group-hover:text-neon-green/20 transition-colors duration-500" />
                  
                  {/* Scanning Animation */}
                  <div className="absolute inset-x-0 h-[2px] bg-neon-green/30 shadow-[0_0_15px_#00ff9d] animate-scan" />
                  
                  {/* Decorative Elements */}
                  <div className="absolute top-4 left-4 font-mono text-[8px] text-white/30 uppercase tracking-[0.2em]">
                    ID: HK-7792 <br />
                    CLASS: SENTINEL
                  </div>
                  <div className="absolute bottom-4 right-4 font-mono text-[8px] text-white/30 uppercase tracking-[0.2em] text-right">
                    VERIFIED_ENTITY <br />
                    M.F. KAZI
                  </div>
                </div>
                
                <div className="mt-6 text-center">
                  <h3 className="font-orbitron font-bold text-xl mb-1 group-hover:text-neon-green transition-colors">FARHAN KAZI</h3>
                  <p className="font-mono text-xs text-white/50 uppercase tracking-widest">CS Student @ VTU</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Text Content */}
          <div className="flex-1">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <div className="inline-block px-4 py-1 rounded-sm bg-white/5 border-l-2 border-neon-green font-mono text-[10px] tracking-widest text-white/60">
                01_PROFILE_DISCLOSURE
              </div>
              
              <h2 className="font-orbitron font-bold text-4xl text-white">
                THE MISSION: <span className="text-neon-green">CYBER_DEFENSE</span>
              </h2>
              
              <p className="text-white/60 leading-relaxed font-space text-lg">
                I am a dedicated Computer Science student with a deep-seated passion for <span className="text-white">cybersecurity</span> and <span className="text-white">ethical hacking</span>. 
                In a world where digital threats evolve daily, I specialize in identifying vulnerabilities before they become liabilities.
              </p>
              
              <p className="text-white/60 leading-relaxed font-space">
                My focus lies at the intersection of <span className="text-cyan-blue">AI-powered security systems</span> and <span className="text-purple-accent">secure infrastructure design</span>. 
                Whether it's penetration testing, SOC operations, or building secure full-stack applications, my goal is to create a safer digital future through code and compliance.
              </p>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12">
                {stats.map((stat, idx) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                    className="p-4 glass-card border-none bg-black/20 rounded-lg group hover:bg-neon-green/5 transition-all"
                  >
                    <stat.icon className="w-5 h-5 text-neon-green/40 group-hover:text-neon-green mb-3 transition-colors" />
                    <div className="font-orbitron font-bold text-2xl mb-1">{stat.value}</div>
                    <div className="font-mono text-[8px] text-white/40 tracking-widest uppercase">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
