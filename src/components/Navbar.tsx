import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Shield, Menu, X, Github, Linkedin, MessageSquare } from 'lucide-react';
import { cn } from '../lib/utils';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('HERO');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      
      const sections = ['hero', 'about', 'skills', 'projects', 'dashboard', 'contact'];
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 100 && rect.bottom >= 100) {
            setActiveSection(section.toUpperCase());
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'HERO', href: '#hero' },
    { name: 'ABOUT', href: '#about' },
    { name: 'SKILLS', href: '#skills' },
    { name: 'PROJECTS', href: '#projects' },
    { name: 'DASHBOARD', href: '#dashboard' },
    { name: 'CONTACT', href: '#contact' },
  ];

  return (
    <nav className={cn(
      "fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-7xl transition-all duration-500 rounded-2xl",
      isScrolled ? "py-3 bg-cyber-bg/40 backdrop-blur-xl border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)]" : "py-6 bg-transparent"
    )}>
      <div className="container mx-auto px-8 flex items-center justify-between">
        <div className="flex items-center gap-3 group cursor-pointer">
          <div className="relative">
            <div className="absolute inset-0 bg-neon-green/20 blur-md rounded-full group-hover:bg-neon-green/40 transition-all" />
            <Shield className="w-8 h-8 text-neon-green relative z-10" />
          </div>
          <span className="font-orbitron font-bold text-xl tracking-tighter hidden sm:block">
            FARHAN<span className="text-neon-green">.KAZI</span>
          </span>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className={cn(
                "font-mono text-[10px] tracking-widest transition-all relative group",
                activeSection === link.name ? "text-neon-green" : "text-white/60 hover:text-white"
              )}
            >
              <span className="relative z-10">{link.name}</span>
              {activeSection === link.name && (
                <motion.span 
                  layoutId="activeNav"
                  className="absolute -bottom-1 left-0 w-full h-[1px] bg-neon-green shadow-[0_0_10px_#00ff9d]" 
                />
              )}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-3">
            <motion.a 
              whileHover={{ scale: 1.1, color: '#00ff9d' }}
              href="https://github.com/Farhan07-Web" 
              target="_blank" 
              rel="noreferrer" 
              className="text-white/70 transition-colors"
            >
              <Github className="w-5 h-5" />
            </motion.a>
            <motion.a 
              whileHover={{ scale: 1.1, color: '#00ff9d' }}
              href="https://www.linkedin.com/in/farhan-kazi-85582a298" 
              target="_blank" 
              rel="noreferrer" 
              className="text-white/70 transition-colors"
            >
              <Linkedin className="w-5 h-5" />
            </motion.a>
          </div>
          
          <button className="hidden lg:flex items-center gap-2 px-5 py-2.5 border border-neon-green/20 rounded-xl font-mono text-[10px] tracking-widest hover:bg-neon-green/10 hover:border-neon-green transition-all group overflow-hidden relative">
             <div className="absolute inset-0 bg-neon-green/5 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            <MessageSquare className="w-3 h-3 text-neon-green relative z-10" />
            <span className="relative z-10 uppercase">Connect</span>
          </button>

          <button 
            className="md:hidden text-white p-2 hover:bg-white/5 rounded-lg transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <motion.div 
        initial={{ opacity: 0, height: 0 }}
        animate={{ opacity: mobileMenuOpen ? 1 : 0, height: mobileMenuOpen ? 'auto' : 0 }}
        className="md:hidden bg-cyber-bg/95 backdrop-blur-xl border-b border-neon-green/20 overflow-hidden"
      >
        <div className="container mx-auto px-6 py-8 flex flex-col gap-6">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="font-orbitron font-bold text-xl text-white/80 hover:text-neon-green"
            >
              {link.name}
            </a>
          ))}
          <div className="flex gap-4 pt-4 border-t border-white/10">
            <a href="https://github.com/Farhan07-Web" className="text-neon-green"><Github /></a>
            <a href="https://www.linkedin.com/in/farhan-kazi-85582a298" className="text-neon-green"><Linkedin /></a>
          </div>
        </div>
      </motion.div>
    </nav>
  );
};

export default Navbar;
