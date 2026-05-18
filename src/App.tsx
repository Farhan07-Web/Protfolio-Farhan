/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState, useRef } from 'react';
import { motion, useScroll, useSpring, AnimatePresence } from 'motion/react';
import { gsap } from 'gsap';
import { Bot, Cpu as CpuIcon, Wifi, AlertTriangle, Shield } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Dashboard from './components/Dashboard';
import Services from './components/Services';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import MatrixBackground from './components/ui/MatrixBackground';

export default function App() {
  const [loading, setLoading] = useState(true);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2800);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-[#050816] text-white selection:bg-neon-green selection:text-black">
      <AnimatePresence mode="wait">
        {loading ? (
          <motion.div 
            key="loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="fixed inset-0 bg-[#050816] flex flex-col items-center justify-center z-[100] gap-10 overflow-hidden"
          >
            <div className="relative">
              <motion.div 
                initial={{ opacity: 0, scale: 0.5, rotate: -45 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{ duration: 1, ease: "backOut" }}
                className="w-48 h-48 border-[1px] border-neon-green/20 rounded-full flex items-center justify-center p-6 relative"
              >
                <div className="absolute inset-0 border-[1px] border-neon-green rounded-full border-t-transparent animate-spin duration-1000" />
                <div className="absolute inset-4 border-[1px] border-cyan-blue/30 rounded-full border-b-transparent animate-[spin_2s_linear_infinite_reverse]" />
                <Shield className="w-20 h-20 text-neon-green animate-pulse" />
              </motion.div>
            </div>
            
            <div className="space-y-4 flex flex-col items-center">
              <motion.div 
                initial={{ opacity: 0, letterSpacing: "1em" }}
                animate={{ opacity: 1, letterSpacing: "0.5em" }}
                className="text-neon-green font-orbitron font-black text-sm text-center uppercase"
              >
                FARHAN_CYBER_PLATFORM_v2.0
              </motion.div>
              
              <div className="flex gap-2">
                 {[0, 1, 2].map((i) => (
                   <motion.div
                    key={i}
                    animate={{ opacity: [0.2, 1, 0.2] }}
                    transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.2 }}
                    className="w-2 h-2 rounded-full bg-neon-green shadow-[0_0_10px_#00ff9d]"
                   />
                 ))}
              </div>
            </div>

            <div className="w-80 h-[2px] bg-white/5 rounded-full overflow-hidden relative">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ duration: 2.5, ease: "easeInOut" }}
                className="h-full bg-gradient-to-r from-neon-green via-cyan-blue to-purple-accent"
              />
            </div>
            <div className="scanline opacity-10" />
          </motion.div>
        ) : (
          <motion.div 
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
          >
            {/* Background Elements */}
            <MatrixBackground />
            <div className="fixed inset-0 pointer-events-none z-[60]">
              <div className="scanline" />
            </div>

            {/* Custom Interactive Elements */}
            <CustomCursor />
            <MouseGlow />

            {/* Progress Bar */}
            <motion.div 
              className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-neon-green to-cyan-blue z-[100] origin-left shadow-[0_0_20px_#00ff9d]"
              style={{ scaleX }}
            />

            {/* UI Elements */}
            <Navbar />
            
            <AIStatusWidget />
            
            <main className="relative z-10">
              <Hero />
              <About />
              <Skills />
              <Projects />
              <Experience />
              <Dashboard />
              <Services />
              <Testimonials />
              <Contact />
            </main>

            <Footer />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function CustomCursor() {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [isPointer, setIsPointer] = useState(false);

  useEffect(() => {
    const move = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      const el = document.elementFromPoint(e.clientX, e.clientY);
      setIsPointer(!!el && window.getComputedStyle(el).cursor === 'pointer');
    };
    window.addEventListener('mousemove', move);
    return () => window.removeEventListener('mousemove', move);
  }, []);

  return (
    <motion.div 
      className="custom-cursor hidden lg:block"
      animate={{ 
        x: pos.x - 10, 
        y: pos.y - 10,
        scale: isPointer ? 1.5 : 1,
        borderWidth: isPointer ? "1px" : "1px",
        borderColor: isPointer ? "#00e5ff" : "#00ff9d",
        boxShadow: isPointer ? "0 0 20px rgba(0, 229, 255, 0.4)" : "0 0 10px rgba(0, 255, 157, 0.2)"
      }}
      transition={{ type: "spring", damping: 35, stiffness: 450, mass: 0.4 }}
    />
  );
}

function AIStatusWidget() {
  const [active, setActive] = useState(false);

  return (
    <div className="fixed bottom-10 right-10 z-[100] group">
      <AnimatePresence>
        {active && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            className="absolute bottom-16 right-0 w-72 glass-card p-6 rounded-2xl border-neon-green/30"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 bg-neon-green/20 rounded-full flex items-center justify-center">
                <Bot className="w-4 h-4 text-neon-green" />
              </div>
              <div>
                <p className="font-orbitron font-bold text-xs">CYBER_AI_V2</p>
                <div className="flex items-center gap-1">
                  <div className="w-1.5 h-1.5 rounded-full bg-neon-green animate-pulse" />
                  <p className="font-mono text-[8px] text-neon-green tracking-widest uppercase">SYSTEM_LEARNING</p>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              {[
                { label: 'THREAT_INTEL', value: 'OPTIMAL', icon: Wifi },
                { label: 'CORE_PROTECTION', value: 'ENABLED', icon: CpuIcon },
                { label: 'NETWORK_SCAN', value: 'RUNNING', icon: AlertTriangle },
              ].map((item, idx) => (
                <div key={idx} className="flex items-center justify-between p-2 bg-white/5 rounded-lg">
                  <div className="flex items-center gap-2">
                    <item.icon className="w-3 h-3 text-white/40" />
                    <span className="font-mono text-[8px] text-white/60 tracking-widest uppercase">{item.label}</span>
                  </div>
                  <span className="font-mono text-[8px] text-neon-green">{item.value}</span>
                </div>
              ))}
            </div>

            <div className="mt-4 pt-4 border-t border-white/10">
              <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden">
                <motion.div 
                  animate={{ width: ["10%", "90%", "40%", "70%"] }}
                  transition={{ duration: 5, repeat: Infinity }}
                  className="h-full bg-neon-green"
                />
              </div>
              <p className="mt-2 font-mono text-[8px] text-white/30 text-center uppercase tracking-widest">NEURAL_SYNC_STABLE</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button 
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setActive(!active)}
        className="w-14 h-14 bg-cyber-bg border border-neon-green/50 rounded-full flex items-center justify-center shadow-[0_0_20px_#00ff9d30] hover:shadow-[0_0_30px_#00ff9d60] transition-all relative overflow-hidden"
      >
        <Bot className="w-7 h-7 text-neon-green relative z-10" />
        <div className="absolute inset-x-0 h-[2px] bg-neon-green/30 shadow-[0_0_10px_#00ff9d] animate-scan" />
      </motion.button>
    </div>
  );
}

function MouseGlow() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div 
      className="fixed inset-0 pointer-events-none z-20 overflow-hidden"
      style={{
        background: `radial-gradient(600px circle at ${mousePos.x}px ${mousePos.y}px, rgba(0, 229, 255, 0.05), transparent 80%)`
      }}
    />
  );
}
