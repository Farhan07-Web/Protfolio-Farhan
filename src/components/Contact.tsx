import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, Mail, Phone, Linkedin, Github, ShieldCheck, Lock, Terminal } from 'lucide-react';

const Contact = () => {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate secure transmission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 2000);
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Info Side */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="inline-block px-4 py-1 rounded-sm bg-white/5 border-l-2 border-neon-green font-mono text-[10px] tracking-widest text-white/60 mb-6 uppercase">
              06_SECURE_UPLINK
            </div>
            
            <h2 className="font-orbitron font-bold text-5xl mb-8 leading-tight">
              ESTABLISH <br />
              <span className="text-neon-green">CONNECTION</span>
            </h2>
            
            <p className="text-white/60 text-lg font-space leading-relaxed mb-10 max-w-md">
              Encrypted channel open for collaboration, security inquiries, or mission-critical discussions. 
              Drop a message via the secure terminal.
            </p>

            <div className="space-y-6">
              <div className="flex items-center gap-6 group">
                <div className="w-12 h-12 glass-card rounded-lg flex items-center justify-center border border-white/5 group-hover:border-neon-green/30 group-hover:bg-neon-green/5 transition-all transition-colors duration-500">
                  <Mail className="w-5 h-5 text-neon-green" />
                </div>
                <div>
                  <p className="font-mono text-[10px] text-white/40 uppercase tracking-widest mb-1">EMAIL_VECTOR</p>
                  <p className="font-orbitron font-bold text-lg">farhankazi4002@gmail.com</p>
                </div>
              </div>

              <div className="flex items-center gap-6 group">
                <div className="w-12 h-12 glass-card rounded-lg flex items-center justify-center border border-white/5 group-hover:border-cyan-blue/30 group-hover:bg-cyan-blue/5 transition-all transition-colors duration-500">
                  <Phone className="w-5 h-5 text-cyan-blue" />
                </div>
                <div>
                  <p className="font-mono text-[10px] text-white/40 uppercase tracking-widest mb-1">COMMS_LINE</p>
                  <p className="font-orbitron font-bold text-lg">+91 8088654905</p>
                </div>
              </div>

              <div className="flex items-center gap-6 group">
                <div className="w-12 h-12 glass-card rounded-lg flex items-center justify-center border border-white/5 group-hover:border-purple-accent/30 group-hover:bg-purple-accent/5 transition-all transition-colors duration-500">
                  <Linkedin className="w-5 h-5 text-purple-accent" />
                </div>
                <div>
                  <p className="font-mono text-[10px] text-white/40 uppercase tracking-widest mb-1">SOCIAL_NODE</p>
                  <p className="font-orbitron font-bold text-lg">LinkedIn/Farhan-Kazi</p>
                </div>
              </div>
            </div>

            {/* Decorative Terminal Line */}
            <div className="mt-16 p-4 bg-black/40 border border-white/5 rounded-lg flex items-center gap-4 text-white/30 font-mono text-xs">
              <Terminal className="w-4 h-4" />
              <div className="flex-1 overflow-hidden whitespace-nowrap">
                <motion.span 
                  animate={{ opacity: [1, 0, 1] }} 
                  transition={{ duration: 1, repeat: Infinity }}
                  className="mr-2"
                >
                  _
                </motion.span>
                SYSTEM_ID: RED_OCTOBER_66 // ENCRYPTION_LEVEL: AES_512_GCM // STATUS: LISTENING...
              </div>
            </div>
          </motion.div>

          {/* Form Side */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            {/* Background Glow */}
            <div className="absolute inset-0 bg-neon-green/5 blur-[100px] rounded-full pointer-events-none" />
            
            <div className="relative glass-card p-10 rounded-2xl border border-white/10 overflow-hidden">
               {/* Terminal Overlay for Success */}
               <AnimatePresence>
                {submitted && (
                  <motion.div 
                    initial={{ opacity: 0, scale: 1.1 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="absolute inset-0 z-50 bg-cyber-bg/95 backdrop-blur-xl flex flex-col items-center justify-center p-8 text-center"
                  >
                    <div className="w-20 h-20 bg-neon-green/20 rounded-full flex items-center justify-center mb-6 neon-border">
                      <ShieldCheck className="w-10 h-10 text-neon-green" />
                    </div>
                    <h3 className="font-orbitron font-bold text-2xl text-white mb-2 uppercase">DATA_TRANSMITTED</h3>
                    <p className="text-white/60 font-mono text-xs uppercase tracking-widest mb-8">CONNECTION_ID: #HK-{Math.floor(Math.random()*9000)+1000}</p>
                    <button 
                      onClick={() => setSubmitted(false)}
                      className="px-6 py-3 border border-neon-green text-neon-green font-mono text-xs uppercase tracking-[0.2em] hover:bg-neon-green hover:text-black transition-all"
                    >
                      OPEN_NEW_LINK
                    </button>
                  </motion.div>
                )}
               </AnimatePresence>

               <div className="flex items-center justify-between mb-8">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-alert/50" />
                  <div className="w-3 h-3 rounded-full bg-orange-500/50" />
                  <div className="w-3 h-3 rounded-full bg-neon-green/50" />
                </div>
                <div className="flex items-center gap-2 text-[10px] font-mono text-white/30 uppercase tracking-widest">
                  <Lock className="w-3 h-3" />
                  SECURE_DATA_LAYER
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="font-mono text-[10px] text-white/40 uppercase tracking-widest ml-1">SUBJECT_NAME</label>
                    <input 
                      required
                      type="text" 
                      placeholder="ENTER_NAME"
                      className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 font-mono text-sm focus:outline-none focus:border-neon-green/50 focus:bg-white/10 transition-all text-white placeholder:text-white/20"
                      value={formState.name}
                      onChange={(e) => setFormState({...formState, name: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="font-mono text-[10px] text-white/40 uppercase tracking-widest ml-1">SENDER_VECTOR</label>
                    <input 
                      required
                      type="email" 
                      placeholder="ENTER_EMAIL"
                      className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 font-mono text-sm focus:outline-none focus:border-neon-green/50 focus:bg-white/10 transition-all text-white placeholder:text-white/20"
                      value={formState.email}
                      onChange={(e) => setFormState({...formState, email: e.target.value})}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="font-mono text-[10px] text-white/40 uppercase tracking-widest ml-1">MESSAGE_TARGET_TYPE</label>
                  <select 
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 font-mono text-sm focus:outline-none focus:border-neon-green/50 focus:bg-white/10 transition-all text-white appearance-none cursor-pointer"
                    value={formState.subject}
                    onChange={(e) => setFormState({...formState, subject: e.target.value})}
                  >
                    <option value="" className="bg-[#0a1025]">SELECT_MISSION_TYPE</option>
                    <option value="Collab" className="bg-[#0a1025]">SECURITY_COLLABORATION</option>
                    <option value="Hiring" className="bg-[#0a1025]">GOVERNMENT_HIRE</option>
                    <option value="Pentest" className="bg-[#0a1025]">PENTEST_REQUEST</option>
                    <option value="Other" className="bg-[#0a1025]">GENERAL_ENCRYPTION</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="font-mono text-[10px] text-white/40 uppercase tracking-widest ml-1">ENCRYPTED_MESSAGE</label>
                  <textarea 
                    rows={4}
                    placeholder="ENTER_PAYLOAD..."
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 font-mono text-sm focus:outline-none focus:border-neon-green/50 focus:bg-white/10 transition-all text-white placeholder:text-white/20 resize-none"
                    value={formState.message}
                    onChange={(e) => setFormState({...formState, message: e.target.value})}
                  />
                </div>

                <motion.button 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  disabled={isSubmitting}
                  className="w-full py-4 bg-neon-green text-black font-orbitron font-bold text-sm tracking-widest rounded-lg flex items-center justify-center gap-3 disabled:opacity-50 relative group overflow-hidden"
                >
                  <div className="absolute inset-0 bg-white/20 translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-out" />
                  <span className="relative z-10 flex items-center gap-2">
                    {isSubmitting ? (
                      <>
                        <div className="w-4 h-4 border-2 border-black border-t-transparent animate-spin rounded-full" />
                        TRANSMITTING...
                      </>
                    ) : (
                      <>
                        SEND_MESSAGE
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </span>
                </motion.button>

                <div className="flex items-center justify-center gap-2 pt-4 opacity-40">
                  <ShieldCheck className="w-3 h-3 text-neon-green" />
                  <span className="font-mono text-[8px] uppercase tracking-widest">TLS_v1.3_PROTECTED // E2EE_ENABLED</span>
                </div>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
