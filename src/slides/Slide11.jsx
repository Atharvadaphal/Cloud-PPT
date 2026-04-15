import React from 'react';
import { motion } from 'framer-motion';
import { Coins, Maximize, Globe, RefreshCw, ShieldCheck, LifeBuoy } from 'lucide-react';

export default function Slide11() {
  // SVG paths connecting the center orb to the 6 outer cards
  const paths = [
    "M 37.5 50 C 33 50, 33 15, 30 15", // To Left Top
    "M 37.5 50 L 30 50",               // To Left Mid
    "M 37.5 50 C 33 50, 33 85, 30 85", // To Left Bot
    "M 62.5 50 C 67 50, 67 15, 70 15", // To Right Top
    "M 62.5 50 L 70 50",               // To Right Mid
    "M 62.5 50 C 67 50, 67 85, 70 85"  // To Right Bot
  ];

  const leftCards = [
    { title: "Cost Efficiency", desc: "Pay only for the resources you use.", icon: <Coins className="text-orange-500 w-8 h-8" /> },
    { title: "Scalability", desc: "Instantly scale resources up or down.", icon: <Maximize className="text-rose-500 w-8 h-8" /> },
    { title: "Global Access", desc: "Reach your users anywhere worldwide.", icon: <Globe className="text-amber-500 w-8 h-8" /> }
  ];

  const rightCards = [
    { title: "Auto Updates", desc: "No manual server maintenance.", icon: <RefreshCw className="text-amber-500 w-8 h-8" /> },
    { title: "Reliability", desc: "99.9% uptime and load balancing.", icon: <ShieldCheck className="text-orange-500 w-8 h-8" /> },
    { title: "Disaster Recovery", desc: "Automated backups and safety.", icon: <LifeBuoy className="text-rose-500 w-8 h-8" /> }
  ];

  return (
    <div className="absolute w-[95%] max-w-7xl h-[85vh] flex flex-col justify-center items-center z-10">
        
        {/* Subtle Section Title */}
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="absolute top-4 text-slate-400 font-bold tracking-widest uppercase">
            Core Benefits
        </motion.div>

        <div className="relative w-full h-[650px] flex justify-between items-center mt-8">
            
            {/* 1. Animated SVG Connection Lines */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
                <defs>
                    <linearGradient id="warm-line" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#f97316" /> {/* Orange */}
                        <stop offset="50%" stopColor="#f43f5e" /> {/* Rose */}
                        <stop offset="100%" stopColor="#f59e0b" /> {/* Amber */}
                    </linearGradient>
                </defs>
                {paths.map((d, i) => (
                    <motion.path
                        key={i}
                        d={d}
                        fill="none"
                        stroke="url(#warm-line)"
                        strokeWidth="0.3"
                        strokeLinecap="round"
                        initial={{ pathLength: 0, opacity: 0 }}
                        animate={{ pathLength: 1, opacity: 0.6 }}
                        transition={{ duration: 0.8, delay: 0.4 + (i * 0.1), ease: "easeOut" }}
                    />
                ))}
            </svg>

            {/* 2. Left Column Cards */}
            <div className="w-[28%] flex flex-col justify-between h-full py-2 z-10">
                {leftCards.map((card, i) => (
                    <motion.div key={i} initial={{ opacity: 0, x: -50, scale: 0.9 }} animate={{ opacity: 1, x: 0, scale: 1 }} transition={{ delay: 0.8 + (i * 0.15), type: "spring", bounce: 0.4 }}
                        className="bg-white/90 backdrop-blur-xl p-5 rounded-2xl border border-orange-200 shadow-[0_15px_35px_rgba(249,115,22,0.12)] flex items-center gap-5 hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(249,115,22,0.2)] transition-all cursor-default">
                        <div className="bg-orange-50 p-4 rounded-xl shrink-0">{card.icon}</div>
                        <div>
                            <h3 className="text-xl font-bold text-slate-800">{card.title}</h3>
                            <p className="text-sm text-slate-500 leading-snug mt-1">{card.desc}</p>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* 3. Central Glowing Hub (The Title) */}
            <motion.div initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.7, type: "spring", bounce: 0.5 }}
                className="w-[26%] z-10 aspect-square rounded-full bg-gradient-to-br from-orange-400 via-rose-500 to-amber-500 p-1 shadow-[0_0_80px_rgba(244,63,94,0.4)] flex items-center justify-center relative group">
                
                {/* Inner White Orb */}
                <div className="bg-white rounded-full w-[96%] h-[96%] flex flex-col items-center justify-center text-center p-8 shadow-inner z-10">
                    <h2 className="text-3xl lg:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-br from-orange-600 to-rose-600 leading-tight">
                        Advantages<br/>of Cloud<br/>Computing
                    </h2>
                </div>
                
                {/* Pulsing Outer Ring */}
                <motion.div 
                    animate={{ scale: [1, 1.05, 1], opacity: [0.5, 0.8, 0.5] }} 
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute inset-0 rounded-full border-2 border-rose-300 pointer-events-none" 
                />
            </motion.div>

            {/* 4. Right Column Cards */}
            <div className="w-[28%] flex flex-col justify-between h-full py-2 z-10">
                {rightCards.map((card, i) => (
                    <motion.div key={i} initial={{ opacity: 0, x: 50, scale: 0.9 }} animate={{ opacity: 1, x: 0, scale: 1 }} transition={{ delay: 0.8 + (i * 0.15), type: "spring", bounce: 0.4 }}
                        className="bg-white/90 backdrop-blur-xl p-5 rounded-2xl border border-rose-200 shadow-[0_15px_35px_rgba(244,63,94,0.12)] flex items-center gap-5 hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(244,63,94,0.2)] transition-all cursor-default">
                        <div className="bg-rose-50 p-4 rounded-xl shrink-0">{card.icon}</div>
                        <div>
                            <h3 className="text-xl font-bold text-slate-800">{card.title}</h3>
                            <p className="text-sm text-slate-500 leading-snug mt-1">{card.desc}</p>
                        </div>
                    </motion.div>
                ))}
            </div>

        </div>
    </div>
  );
}