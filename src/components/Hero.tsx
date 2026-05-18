import React, { useState, useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from 'motion/react';
import { TypeAnimation } from 'react-type-animation';
import { 
  Terminal, Shield, Cpu, Lock, ChevronRight, 
  Download, Globe, Zap, AlertTriangle, Activity 
} from 'lucide-react';

const Hero = () => {
  // Mouse 3D Tilt Effect for Image Card
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  
  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);
  
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["15deg", "-15deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-15deg", "15deg"]);

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <section id="hero" className="relative min-h-[110vh] flex items-center pt-32 pb-20 overflow-hidden bg-[#050816]">
      {/* Premium Background Elements */}
      <div className="absolute inset-0 matrix-bg opacity-[0.03] pointer-events-none" />
      <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-neon-green/5 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-cyan-blue/5 blur-[150px] rounded-full pointer-events-none" />
      
      {/* Animated Grid Background */}
      <div className="absolute inset-0 opacity-[0.1] pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Content (Text) - Col 7 */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-neon-green/5 border border-neon-green/20 text-neon-green text-[10px] font-mono tracking-[0.3em] mb-8 uppercase">
              <span className="w-2 h-2 rounded-full bg-neon-green animate-pulse shadow-[0_0_10px_#00ff9d]" />
              Establishing_Secure_Connection
            </div>

            <h1 className="font-orbitron font-black text-6xl md:text-8xl lg:text-9xl leading-[0.9] mb-8 tracking-tighter">
              <span className="block opacity-80">MOHAMMAD</span>
              <span className="gradient-text">FARHAN KAZI</span>
            </h1>

            <div className="font-mono text-xl md:text-2xl text-white/50 mb-10 min-h-[1.5em] flex items-center gap-3">
              <span className="text-neon-green/50 animate-pulse">&gt;</span>
              <TypeAnimation
                sequence={[
                  'CYBER_SECURITY_LEADER', 2000,
                  'PENETRATION_TESTER_PRO', 2000,
                  'RED_TEAM_SPECIALIST', 2000,
                  'AI_SECURITY_ANALYST', 2000,
                ]}
                wrapper="span"
                speed={50}
                repeat={Infinity}
              />
            </div>

            <p className="text-white/40 max-w-xl mb-12 leading-relaxed font-space text-lg flex items-center">
              <span className="text-neon-green text-4xl font-bold mr-3 border-b border-neon-green/30">E</span>
              ngineering high-resilience digital fortresses. Senior researcher dedicated to defensive architecture and predictive threat intelligence.
            </p>

            <div className="flex flex-wrap gap-8 items-center">
              <motion.button 
                whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(0, 255, 157, 0.4)" }}
                whileTap={{ scale: 0.95 }}
                className="relative px-12 py-6 bg-neon-green text-black font-orbitron font-bold text-xs tracking-[0.2em] rounded-2xl overflow-hidden group"
              >
                <span className="relative z-10 flex items-center gap-2 uppercase">
                  Explore_Operations
                  <ChevronRight className="w-4 h-4" />
                </span>
                <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              </motion.button>

              <motion.button 
                whileHover={{ scale: 1.05, borderColor: "#00ff9d", color: "#00ff9d" }}
                whileTap={{ scale: 0.95 }}
                className="px-12 py-6 border border-white/10 text-white/70 font-orbitron font-bold text-xs tracking-[0.2em] rounded-2xl transition-all flex items-center gap-2 group backdrop-blur-sm relative overflow-hidden"
              >
                 <div className="absolute inset-0 bg-white/5 -translate-x-full group-hover:translate-x-0 transition-transform duration-300" />
                <Download className="w-4 h-4 group-hover:animate-bounce relative z-10" />
                <span className="relative z-10 uppercase">Download_CV</span>
              </motion.button>
            </div>

            {/* Quick Stats HUD - Desktop Only */}
            <div className="hidden lg:grid grid-cols-3 gap-8 mt-24 pt-12 border-t border-white/5">
              {[
                { label: 'THREAT_STATUS', value: 'OPTIMAL', color: 'text-neon-green' },
                { label: 'AI_MONITORING', value: 'ENABLED', color: 'text-cyan-blue' },
                { label: 'UPLINK_Uptime', value: '99.99%', color: 'text-purple-accent' },
              ].map((stat) => (
                <div key={stat.label} className="space-y-2">
                  <div className="font-mono text-[9px] text-white/20 tracking-[.5em] uppercase">{stat.label}</div>
                  <div className={`font-orbitron font-bold text-base ${stat.color} tracking-wider`}>{stat.value}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Content (Image & Interactive Terminal) - Col 5 */}
          <div className="lg:col-span-5 relative mt-20 lg:mt-0 flex justify-center lg:justify-end">
            
            {/* Background glowing blobs */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-neon-green/5 blur-[120px] rounded-full z-0 opacity-50" />

            {/* Image Card Container with 3D Tilt */}
            <motion.div
              style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              className="relative z-20 group cursor-none"
            >
              {/* Floating Holographic Elements */}
              <motion.div 
                animate={{ y: [0, -20, 0], x: [0, 10, 0], rotateZ: [0, 5, 0] }}
                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-16 -right-12 z-30 p-5 glass-card rounded-3xl border-purple-accent/30 shadow-[0_0_30px_rgba(139,92,246,0.3)] backdrop-blur-2xl"
              >
                <Shield className="w-10 h-10 text-purple-accent mb-2" />
                <div className="font-mono text-[9px] text-purple-accent font-bold tracking-tighter">SECURE.SHIELD_v4.2</div>
                <div className="font-mono text-[7px] text-white/20 mt-1 uppercase">Kernel Protection Active</div>
              </motion.div>

              <motion.div 
                animate={{ y: [0, 20, 0], x: [0, -10, 0], rotateZ: [0, -5, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute top-1/2 -left-16 z-30 p-5 glass-card rounded-3xl border-cyan-blue/30 shadow-[0_0_30px_rgba(0,229,255,0.3)] backdrop-blur-2xl"
              >
                <Activity className="w-10 h-10 text-cyan-blue mb-2" />
                <div className="font-mono text-[9px] text-cyan-blue font-bold tracking-tighter">OPS.LIVE_HEARTBEAT</div>
                <div className="font-mono text-[7px] text-white/20 mt-1 uppercase">System Core Balanced</div>
              </motion.div>

              {/* Profile Image Frame */}
              <div 
                className="relative w-80 md:w-[450px] aspect-[4/5] rounded-[2.5rem] overflow-hidden glass-card p-0 group-hover:shadow-[0_50px_100px_rgba(0,255,157,0.15)] transition-all duration-700"
                style={{ transform: "translateZ(60px)" }}
              >
                {/* Image Placeholder with high-end effects */}
                <div className="relative w-full h-full">
                   {/* Background Gradient Mesh */}
                   <div className="absolute inset-0 bg-gradient-to-tr from-neon-green/20 via-transparent to-purple-accent/20 z-0 opacity-40 mix-blend-overlay" />
                   
                   <motion.img 
                    initial={{ scale: 1.1, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    src="/farhan_photo.png" 
                    alt="Mohammad Farhan Kazi"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1974&auto=format&fit=crop';
                    }}
                    className="w-full h-full object-cover relative z-10 transition-all duration-1000 group-hover:scale-110 filter brightness-[1.05] contrast-[1.1] saturate-[1.1]"
                  />
                  
                  {/* Cinematic Overlays */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050816] via-transparent to-transparent z-20 opacity-90" />
                  <div className="absolute inset-0 bg-gradient-to-b from-cyan-blue/5 via-transparent to-transparent z-20" />
                  
                  {/* Glowing Rim Lighting */}
                  <div className="absolute inset-0 shadow-[inset_0_0_80px_rgba(0,255,157,0.4)] z-25 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                  <div className="absolute inset-0 shadow-[inset_0_0_80px_rgba(0,229,255,0.4)] z-25 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-700 delay-100" />
                  
                  {/* Glassmorphism Frame Inner */}
                  <div className="absolute inset-0 pointer-events-none border-[20px] border-white/5 rounded-[2.5rem] z-30" />
                  
                  {/* Cyber Scanning Line Animation */}
                  <motion.div 
                    animate={{ top: ['0%', '100%', '0%'] }}
                    transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                    className="absolute left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-neon-green to-transparent z-50 opacity-40 blur-[2px]"
                  />
                  
                  {/* Holographic Border Beam Animation */}
                  <div className="absolute inset-0 border-2 border-neon-green/30 animate-border-beam z-40 rounded-[2.5rem]" />
                </div>

                {/* Cyber Stats HUD Overlay */}
                <div className="absolute bottom-10 left-10 right-10 z-40 flex justify-between items-end">
                   <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-neon-green shadow-[0_0_10px_#00ff9d]" />
                        <span className="font-mono text-[10px] text-white/80 tracking-widest uppercase font-bold">UPLINK: ESTABLISHED</span>
                      </div>
                      <div className="font-orbitron font-black text-lg text-neon-green tracking-tighter">SEC._CLEARANCE: ALPHA-7</div>
                   </div>
                   <motion.div 
                    whileHover={{ scale: 1.2, rotate: 180 }}
                    className="w-16 h-16 rounded-full border border-white/10 flex items-center justify-center backdrop-blur-xl bg-neon-green/5 shadow-[0_0_30px_rgba(0,255,157,0.2)] group-hover:border-neon-green/40 transition-all duration-500"
                   >
                      <Zap className="w-7 h-7 text-neon-green animate-pulse" />
                   </motion.div>
                </div>
              </div>
              
              {/* Dynamic Mouse Shadow */}
              <div className="absolute -bottom-16 inset-x-12 h-32 bg-neon-green/20 blur-[80px] opacity-0 group-hover:opacity-100 transition-all duration-1000 pointer-events-none scale-x-150" />
            </motion.div>

            {/* Asymmetrical Terminal Dashboard Component */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, x: 100 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ delay: 1, duration: 1, ease: "easeOut" }}
              className="absolute -right-24 top-1/3 -translate-y-1/2 w-80 hidden 2xl:block z-10"
            >
              <div className="glass-card p-6 rounded-[2rem] border-white/5 bg-black/60 shadow-3xl overflow-hidden group/term">
                 {/* Top Bar */}
                 <div className="flex items-center gap-3 mb-6 px-1">
                    <Terminal className="w-4 h-4 text-cyan-blue" />
                    <span className="font-mono text-[10px] text-white/40 tracking-[0.3em] uppercase">ACCESS.LOGS_STREAM</span>
                    <div className="flex-1" />
                    <div className="flex gap-1.5">
                      <div className="w-2 h-2 rounded-full bg-red-alert/40" />
                      <div className="w-2 h-2 rounded-full bg-neon-green/40" />
                    </div>
                 </div>

                 {/* Console Output */}
                 <div className="font-mono text-[9px] space-y-3">
                    <div className="flex gap-3 text-cyan-blue/80">
                       <span className="text-white/10">01</span>
                       <span className="reveal-text">Initializing Kernel[v4.0.2]...</span>
                    </div>
                    <div className="flex gap-3 text-cyan-blue/80">
                       <span className="text-white/10">02</span>
                       <span className="reveal-text">Uplink Encryption: AES-256-GCM</span>
                    </div>
                    <div className="flex gap-3 text-neon-green">
                       <span className="text-white/10">03</span>
                       <span className="font-bold">STATUS: AUTHORIZED_USER_LOGGED</span>
                    </div>
                    <div className="flex gap-3 text-white/30 italic">
                       <span className="text-white/10">04</span>
                       <span>Monitoring threat vectors...</span>
                    </div>
                    <div className="flex gap-3 text-cyan-blue">
                       <span className="text-white/10">05</span>
                       <TypeAnimation
                        sequence={[
                          'Waiting for input...', 2000,
                          'Scanning ports...', 2000,
                          'Accessing database...', 2000,
                        ]}
                        wrapper="span"
                        repeat={Infinity}
                        className="opacity-50"
                       />
                    </div>
                 </div>

                 {/* Decorative Grid inside Terminal */}
                 <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-neon-green/5 blur-3xl rounded-full" />
              </div>
            </motion.div>
          </div>

        </div>
      </div>
      
      {/* Scroll Indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-12 left-12 flex flex-col items-center gap-4 opacity-50 hidden lg:flex"
      >
        <span className="font-mono text-[9px] tracking-[0.8em] uppercase rotate-90 origin-left translate-x-1 mb-8 text-neon-green">INITIALIZE_SEQUENCE</span>
        <div className="w-[1px] h-20 bg-gradient-to-b from-neon-green via-neon-green/50 to-transparent" />
      </motion.div>

      {/* Side HUD Info */}
      <div className="absolute right-12 top-1/2 -translate-y-1/2 flex flex-col gap-12 items-end opacity-20 hidden xl:flex">
         {['INTEL', 'CYBER', 'RESEARCH', 'CODE'].map((label, i) => (
           <div key={label} className="rotate-90 origin-right flex items-center gap-4">
              <span className="font-mono text-[8px] tracking-[0.5em]">{label}</span>
              <div className="w-2 h-2 rounded-full border border-white/40" />
           </div>
         ))}
      </div>
    </section>
  );
};

export default Hero;
