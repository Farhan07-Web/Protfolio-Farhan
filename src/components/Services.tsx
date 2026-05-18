import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Search, FileLock, Zap, Globe, Code } from 'lucide-react';

const Services = () => {
  const services = [
    {
      title: 'Penetration Testing',
      icon: Search,
      description: 'Comprehensive vulnerability assessments for web applications, networks, and cloud infrastructures to identify security gaps.',
      color: 'text-neon-green',
      bg: 'bg-neon-green/5'
    },
    {
      title: 'Security Auditing',
      icon: FileLock,
      description: 'Reviewing systems and code against industry standards (OWASP, ISO 27001) to ensure compliance and data integrity.',
      color: 'text-cyan-blue',
      bg: 'bg-cyan-blue/5'
    },
    {
      title: 'Vulnerability Assessment',
      icon: ShieldCheck,
      description: 'Systematic review of security weaknesses in an information system to evaluate if it is susceptible to known vulnerabilities.',
      color: 'text-purple-accent',
      bg: 'bg-purple-accent/5'
    },
    {
      title: 'Security Automation',
      icon: Zap,
      description: 'Building custom scripts and automated workflows for threat detection, log analysis, and incident response.',
      color: 'text-orange-500',
      bg: 'bg-orange-500/5'
    },
    {
      title: 'Web Security Testing',
      icon: Globe,
      description: 'Deep-dive assessments of web application architectures, focusing on preventing XSS, SQLi, and authentication bypass.',
      color: 'text-red-alert',
      bg: 'bg-red-alert/5'
    },
    {
      title: 'Secure Full-Stack Dev',
      icon: Code,
      description: 'Developing high-performance applications with security-by-design principles from the ground up.',
      color: 'text-blue-500',
      bg: 'bg-blue-500/5'
    }
  ];

  return (
    <section id="services" className="py-24 relative">
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center mb-16">
          <div className="inline-block px-4 py-1 rounded-sm bg-white/5 border-l-2 border-neon-green font-mono text-[10px] tracking-widest text-white/60 mb-4 uppercase">
            04_OPERATIONAL_CAPACITIES
          </div>
          <h2 className="font-orbitron font-bold text-4xl text-center uppercase tracking-tight">
            CORE <span className="text-neon-green">SERVICES</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ y: -10 }}
              className={`p-8 glass-card border-none ${service.bg} rounded-xl group transition-all duration-300 relative overflow-hidden`}
            >
              {/* Animated Corner */}
              <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-transparent group-hover:border-white/20 transition-all" />
              
              <div className={`w-12 h-12 rounded-lg ${service.bg} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500`}>
                <service.icon className={`w-6 h-6 ${service.color}`} />
              </div>
              
              <h3 className="font-orbitron font-bold text-xl mb-4 group-hover:text-white transition-colors uppercase">
                {service.title}
              </h3>
              
              <p className="text-white/50 text-sm font-space leading-relaxed">
                {service.description}
              </p>

              <div className="mt-8 flex items-center gap-2 group-hover:gap-4 transition-all">
                <div className={`h-[1px] w-8 ${service.color.replace('text', 'bg')} opacity-50`} />
                <span className="font-mono text-[8px] uppercase tracking-[0.3em] opacity-40 group-hover:opacity-100 group-hover:text-white transition-all">ESTABLISH_CONNECTION</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
