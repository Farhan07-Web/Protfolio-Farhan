import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  AreaChart, Area, BarChart, Bar, Cell
} from 'recharts';
import { 
  ShieldAlert, Activity, Globe, Zap, AlertCircle, 
  Terminal, ShieldCheck, Wifi, Database, Cpu, Radar
} from 'lucide-react';

const Dashboard = () => {
  const [threatCount, setThreatCount] = useState(124);
  const [systemLoad, setSystemLoad] = useState(42);
  const [logs, setLogs] = useState<string[]>([]);

  // Simulation Data
  const trafficData = Array.from({ length: 20 }, (_, i) => ({
    time: i,
    inbound: 30 + Math.random() * 40,
    outbound: 20 + Math.random() * 30,
  }));

  const attackData = [
    { name: 'Brute Force', value: 45 },
    { name: 'DDoS', value: 30 },
    { name: 'SQL Injection', value: 15 },
    { name: 'Philshing', value: 10 },
  ];

  useEffect(() => {
    const logPool = [
      "INBOUND_TCP_PORT_SCAN: 192.168.1.45 >> DEST: 80, 443",
      "AUTHENTICATION_FAILURE: USER(root) @ DOMAIN(soc.int)",
      "MALWARE_SIGNATURE_DETECTED: WIN.TROJAN.COBALTSTRIKE",
      "SYSTEM_UPDATE: FIREWALL_RULES_RELOADED",
      "SSH_LOGIN_SUCCESS: ADMIN @ 10.0.0.5",
      "OUTBOUND_TRAFFIC_SPIKE: SRC: 10.0.0.21 >> ADDR: RUSSIA.EXT",
      "DDoS_MITIGATION_ACTIVE: FILTERING_FLOOD_TRAFFIC",
      "CRITICAL_VULNERABILITY: CVE-2026-00109_PATCH_REQUIRED"
    ];

    const logInterval = setInterval(() => {
      setLogs(prev => [logPool[Math.floor(Math.random() * logPool.length)], ...prev].slice(0, 10));
      setThreatCount(prev => prev + (Math.random() > 0.8 ? 1 : 0));
      setSystemLoad(prev => Math.min(99, Math.max(10, prev + (Math.random() - 0.5) * 5)));
    }, 2000);

    return () => clearInterval(logInterval);
  }, []);

  return (
    <section id="dashboard" className="py-24 bg-cyber-bg relative overflow-hidden">
      {/* Decorative Grid */}
      <div className="absolute inset-0 matrix-bg opacity-10 pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col items-center mb-16">
          <div className="inline-block px-4 py-1 rounded-sm bg-red-alert/10 border-l-2 border-red-alert font-mono text-[10px] tracking-widest text-red-alert mb-4 uppercase">
            LIVE_THREAT_MONITOR
          </div>
          <h2 className="font-orbitron font-bold text-4xl text-center">
            SOC <span className="text-red-alert">COMMAND CENTER</span>
          </h2>
        </div>

        {/* Top Stats Cards */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          {[
            { label: 'THREATS_BLOCKED', value: threatCount, icon: ShieldAlert, color: 'text-red-alert' },
            { label: 'SYSTEM_STABILITY', value: '99.9%', icon: ShieldCheck, color: 'text-neon-green' },
            { label: 'CPU_LOAD', value: `${Math.round(systemLoad)}%`, icon: Cpu, color: 'text-cyan-blue' },
            { label: 'ACTIVE_AGENTS', value: 8, icon: Activity, color: 'text-purple-accent' },
          ].map((stat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card p-6 border-white/5 relative overflow-hidden"
            >
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-mono text-[8px] text-white/40 tracking-[0.2em] mb-1">{stat.label}</div>
                  <div className={`font-orbitron font-bold text-2xl ${stat.color}`}>{stat.value}</div>
                </div>
                <stat.icon className={`w-8 h-8 ${stat.color} opacity-20`} />
              </div>
              <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
            </motion.div>
          ))}
        </div>

        {/* Main Dashboard Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Real-time Traffic Graph */}
          <div className="lg:col-span-2 glass-card p-6 border-white/5 h-[400px] flex flex-col">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-2">
                <Activity className="w-4 h-4 text-cyan-blue" />
                <span className="font-mono text-[10px] text-white/70 tracking-widest uppercase">NETWORK_TRAFFIC_ANALYSIS</span>
              </div>
              <div className="flex gap-4">
                <div className="flex items-center gap-1">
                  <div className="w-2 h-2 rounded-full bg-cyan-blue" />
                  <span className="font-mono text-[8px] text-white/40">INBOUND</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-2 h-2 rounded-full bg-purple-accent" />
                  <span className="font-mono text-[8px] text-white/40">OUTBOUND</span>
                </div>
              </div>
            </div>
            
            <div className="flex-1 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={trafficData}>
                  <defs>
                    <linearGradient id="colorIn" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#00e5ff" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#00e5ff" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorOut" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                  <XAxis dataKey="time" hide />
                  <YAxis hide />
                  <Tooltip 
                    contentStyle={{ backgroundColor: 'rgba(5, 8, 22, 0.9)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '4px' }}
                    labelStyle={{ display: 'none' }}
                  />
                  <Area type="monotone" dataKey="inbound" stroke="#00e5ff" fillOpacity={1} fill="url(#colorIn)" />
                  <Area type="monotone" dataKey="outbound" stroke="#8b5cf6" fillOpacity={1} fill="url(#colorOut)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Terminal Console */}
          <div className="glass-card p-6 border-white/5 h-[400px] flex flex-col bg-black/60">
            <div className="flex items-center gap-2 mb-4">
              <Terminal className="w-4 h-4 text-neon-green" />
              <span className="font-mono text-[10px] text-white/70 tracking-widest uppercase">LIVE_SECURITY_LOGS</span>
            </div>
            
            <div className="flex-1 font-mono text-[9px] overflow-hidden space-y-2">
              {logs.map((log, i) => (
                <motion.div 
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  key={`${i}-${log}`}
                  className={`flex gap-2 ${log.includes('CRITICAL') || log.includes('FAILURE') ? 'text-red-alert' : 'text-neon-green/70'}`}
                >
                  <span className="text-white/20 whitespace-nowrap">[{new Date().toLocaleTimeString()}]</span>
                  <span className="break-all">{log}</span>
                </motion.div>
              ))}
            </div>
            
            <div className="mt-4 pt-4 border-t border-white/5 flex items-center justify-between">
              <div className="flex gap-1">
                <div className="w-2 h-2 rounded-full bg-neon-green animate-pulse" />
                <span className="text-[8px] text-white/40 font-mono">CONNECTION_SECURE</span>
              </div>
              <span className="text-[8px] text-white/40 font-mono uppercase tracking-widest">ENCRYPTION: AES-256</span>
            </div>
          </div>
        </div>

        {/* Bottom Widgets */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-8">
           <div className="glass-card p-6 border-white/5 rounded-xl">
             <div className="flex items-center gap-2 mb-6">
                <AlertCircle className="w-4 h-4 text-purple-accent" />
                <span className="font-mono text-[10px] text-white/70 tracking-widest uppercase">ATTACK_VECTORS</span>
             </div>
             <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={attackData} layout="vertical">
                  <XAxis type="number" hide />
                  <YAxis dataKey="name" type="category" stroke="rgba(255,255,255,0.4)" fontSize={10} width={80} />
                  <Tooltip 
                    cursor={{ fill: 'transparent' }}
                    contentStyle={{ backgroundColor: 'rgba(5, 8, 22, 0.9)', border: '1px solid rgba(255,255,255,0.1)' }}
                  />
                  <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                    {attackData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={index === 0 ? '#ff3b3b' : '#8b5cf6'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
             </div>
           </div>

           <div className="lg:col-span-2 glass-card p-8 border-white/5 rounded-xl flex items-center justify-center bg-gradient-to-br from-cyber-bg to-[#0a1025]">
              <div className="flex flex-col items-center gap-4 text-center">
                <div className="relative">
                  <Globe className="w-24 h-24 text-cyan-blue opacity-20 animate-[spin_30s_linear_infinite]" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Radar className="w-12 h-12 text-cyan-blue animate-pulse" />
                  </div>
                </div>
                <div>
                  <h4 className="font-orbitron font-bold text-lg mb-1">GLOBAL_HONEYPOT_NETWORK</h4>
                  <p className="font-mono text-[10px] text-white/40 tracking-[0.2em] mb-4">MAPPING_IP_REPUTATION_IN_REAL_TIME</p>
                  <div className="flex gap-2">
                    <div className="px-3 py-1 bg-white/5 border border-white/10 rounded-sm font-mono text-[8px] text-neon-green">SENSORS: 48,912</div>
                    <div className="px-3 py-1 bg-white/5 border border-white/10 rounded-sm font-mono text-[8px] text-cyan-blue">NODES: ACTIVE</div>
                  </div>
                </div>
              </div>
           </div>
        </div>
      </div>
    </section>
  );
};

export default Dashboard;
