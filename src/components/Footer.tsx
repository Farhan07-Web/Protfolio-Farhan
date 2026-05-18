import React from 'react';
import { motion } from 'motion/react';
import { Shield, ChevronUp, Github, Linkedin, Mail, Twitter } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-12 relative border-t border-white/5 bg-black/60">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-12">
          {/* Logo & Info */}
          <div className="flex items-center gap-3">
             <div className="w-10 h-10 bg-neon-green/10 flex items-center justify-center border border-neon-green/30 rounded-sm">
                <Shield className="w-6 h-6 text-neon-green" />
             </div>
             <div>
                <h4 className="font-orbitron font-bold text-lg tracking-tight">FARHAN<span className="text-neon-green">.KAZI</span></h4>
                <p className="font-mono text-[9px] text-white/40 uppercase tracking-[0.2em] italic">CYBERSECURITY_SENTINEL_2026</p>
             </div>
          </div>

          {/* Socials */}
          <div className="flex gap-4">
            {[
              { icon: Github, href: "https://github.com/Farhan07-Web" },
              { icon: Linkedin, href: "https://www.linkedin.com/in/farhan-kazi-85582a298" },
              { icon: Mail, href: "mailto:farhankazi4002@gmail.com" },
              { icon: Twitter, href: "#" },
            ].map((social, i) => (
              <motion.a
                key={i}
                href={social.href}
                whileHover={{ y: -5, color: '#00ff9d' }}
                className="w-10 h-10 glass-card rounded-sm flex items-center justify-center border border-white/5 text-white/50 transition-all hover:border-neon-green/30"
              >
                <social.icon className="w-5 h-5" />
              </motion.a>
            ))}
          </div>

          {/* Back to Top */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={scrollToTop}
            className="group flex flex-col items-center gap-1"
          >
            <div className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center border border-white/10 group-hover:border-neon-green/50 transition-all">
              <ChevronUp className="w-5 h-5 text-white/50 group-hover:text-neon-green transition-colors" />
            </div>
            <span className="font-mono text-[8px] text-white/30 uppercase tracking-widest group-hover:text-white transition-colors">BACK_TO_CORE</span>
          </motion.button>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-4 pt-8 border-t border-white/5">
          <p className="font-mono text-[10px] text-white/30 tracking-widest uppercase">
            © 2026 MOHAMMAD FARHAN KAZI. ALL_SYSTEMS_OPERATIONAL.
          </p>
          <div className="flex gap-6 font-mono text-[10px] text-white/20 tracking-widest uppercase">
            <span className="hover:text-neon-green cursor-pointer">PRIVACY_PROTOCOL</span>
            <span className="hover:text-neon-green cursor-pointer">TERMS_OF_ENGAGEMENT</span>
            <span className="hover:text-neon-green cursor-pointer">LICENSE: MIT</span>
          </div>
        </div>
      </div>

      {/* Decorative pulse line */}
      <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-cyan-blue/20 to-transparent" />
    </footer>
  );
};

export default Footer;
