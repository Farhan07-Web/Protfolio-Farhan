import React from 'react';
import { motion } from 'motion/react';
import { Award, Briefcase, GraduationCap, Calendar, CheckCircle2 } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      title: 'Ethical Hacking Intern',
      company: 'TechDefense Solutions',
      period: 'Jan 2026 - Present',
      description: 'Assisting in vulnerability assessments and penetration testing for web applications. Documenting threat vectors and remediation steps.',
      type: 'EXPERIENCE'
    },
    {
      title: 'Security Operations Trainee',
      company: 'CyberOps Academy',
      period: 'Aug 2025 - Dec 2025',
      description: 'Monitoring network traffic using Splunk and Wireshark. Analyzing security logs and implementing firewall rules.',
      type: 'EXPERIENCE'
    },
    {
      title: 'Bachelor of Computer Science',
      company: 'Visvesvaraya Technological University',
      period: '2022 - 2026',
      description: 'Focusing on Network Security, Information Coding Theory, and Artificial Intelligence. Grade: 9.0 CGPA',
      type: 'ACADEMIC'
    }
  ];

  const certifications = [
    { name: 'Certified Ethical Hacker (CEH)', issuer: 'EC-Council', date: '2025' },
    { name: 'CompTIA Security+', issuer: 'CompTIA', date: '2025' },
    { name: 'Google Cybersecurity Certificate', issuer: 'Coursera', date: '2024' },
    { name: 'Cisco CyberOps Associate', issuer: 'Cisco', date: '2024' },
    { name: 'TryHackMe - Top 1%', issuer: 'TryHackMe', date: 'Current' },
    { name: 'HackTheBox - Pro Hacker', issuer: 'HackTheBox', date: 'Current' }
  ];

  return (
    <section id="experience" className="py-24 bg-black/20">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Experience Timeline */}
          <div>
            <div className="flex items-center gap-4 mb-12">
              <div className="w-12 h-12 bg-neon-green/10 flex items-center justify-center border border-neon-green/30 rounded-sm">
                <Briefcase className="w-6 h-6 text-neon-green" />
              </div>
              <h2 className="font-orbitron font-bold text-3xl tracking-tight uppercase">EXPERIENCE & <span className="text-neon-green">ACADEMIA</span></h2>
            </div>

            <div className="space-y-8 relative before:absolute before:left-[23px] before:top-2 before:bottom-0 before:w-[1px] before:bg-white/10">
              {experiences.map((exp, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="relative pl-16 group"
                >
                  <div className="absolute left-4 top-2 w-5 h-5 rounded-full bg-cyber-bg border-4 border-neon-green group-hover:scale-125 transition-transform" />
                  
                  <div className="glass-card p-6 border border-white/5 hover:border-neon-green/30 transition-all">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-mono text-[10px] text-neon-green tracking-widest">{exp.type}</span>
                      <div className="flex items-center gap-1 text-[10px] font-mono text-white/40">
                        <Calendar className="w-3 h-3" />
                        {exp.period}
                      </div>
                    </div>
                    <h3 className="font-orbitron font-bold text-lg mb-1">{exp.title}</h3>
                    <p className="font-space text-sm text-cyan-blue mb-4">{exp.company}</p>
                    <p className="font-space text-sm text-white/60 leading-relaxed italic">{exp.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Certifications Grid */}
          <div>
            <div className="flex items-center gap-4 mb-12">
              <div className="w-12 h-12 bg-cyan-blue/10 flex items-center justify-center border border-cyan-blue/30 rounded-sm">
                <Award className="w-6 h-6 text-cyan-blue" />
              </div>
              <h2 className="font-orbitron font-bold text-3xl tracking-tight uppercase">CERTIFIED <span className="text-cyan-blue">PROTOCOLS</span></h2>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {certifications.map((cert, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="glass-card p-5 border border-white/5 flex items-start gap-4 hover:bg-white/5 transition-colors group"
                >
                  <div className="mt-1">
                    <CheckCircle2 className="w-4 h-4 text-cyan-blue group-hover:text-neon-green transition-colors" />
                  </div>
                  <div>
                    <h4 className="font-orbitron font-bold text-sm mb-1 leading-tight">{cert.name}</h4>
                    <p className="font-mono text-[10px] text-white/40 uppercase tracking-widest">{cert.issuer} • {cert.date}</p>
                  </div>
                </motion.div>
              ))}
              
              {/* Decorative Hologram Card */}
              <motion.div 
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="sm:col-span-2 mt-4 p-8 glass-card border-dashed border-cyan-blue/30 flex flex-col items-center justify-center text-center bg-cyan-blue/5"
              >
                <div className="w-16 h-16 bg-cyan-blue/20 rounded-full flex items-center justify-center mb-4 neon-border animate-pulse">
                  <GraduationCap className="w-8 h-8 text-cyan-blue" />
                </div>
                <h3 className="font-orbitron font-bold text-lg mb-2">CONTINUOUS_LEARNING_ENGINE</h3>
                <p className="font-mono text-[10px] text-cyan-blue/70 tracking-widest leading-relaxed">
                  ACTIVE_RESEARCH: SECURING_GENERATIVE_AI_SYSTEMS <br />
                  CURRENT_FOCUS: WEB3_SECURITY_AUDITING
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
