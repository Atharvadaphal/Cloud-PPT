import React from 'react';
import { motion } from 'framer-motion';

export default function Slide9() {
  const container = {
    show: { transition: { staggerChildren: 0.15 } }
  };

  // 3D swinging animation for the right-side cards
  const rightItem = {
    hidden: { opacity: 0, x: 100, rotateY: -45 },
    show: { opacity: 1, x: 0, rotateY: 0, transition: { type: "spring", bounce: 0.4 } }
  };

  // Smooth slide-in for the left-side text and image
  const leftItem = {
    hidden: { opacity: 0, x: -100 },
    show: { opacity: 1, x: 0, transition: { type: "spring", bounce: 0.3 } }
  };

  return (
    <div className="absolute w-[95%] max-w-7xl z-10 grid md:grid-cols-2 gap-16 items-center">
      
      {/* Left Side: Definition & Real Image */}
      <motion.div variants={container} initial="hidden" animate="show" className="flex flex-col gap-6">
        <motion.div variants={leftItem} className="text-rose-500 font-bold tracking-widest uppercase text-sm mb-[-10px]">
          Service Model 3
        </motion.div>
        
        <motion.h2 variants={leftItem} className="text-6xl font-bold text-slate-900 leading-tight">
          Software as a Service <br/><span className="text-rose-500">(SaaS)</span>
        </motion.h2>
        
        <motion.p variants={leftItem} className="text-2xl text-slate-600 leading-relaxed">
          SaaS delivers ready-to-use applications through the internet. Users access these apps using a web browser <strong className="text-slate-900">without installing any software</strong> on their local devices.
        </motion.p>
        
        <motion.p variants={leftItem} className="text-xl text-slate-500 border-l-4 border-rose-400 pl-5 py-1">
          The cloud provider completely handles all software maintenance, automatic updates, and underlying security.
        </motion.p>
        
        {/* Real-world image placeholder for an actual SaaS interface */}

      </motion.div>

      {/* Right Side: 3D Cascading Example Cards */}
      <motion.div variants={container} initial="hidden" animate="show" className="flex flex-col gap-6">
        {[
          { icon: "📧", title: "Gmail", desc: "Cloud-based email platform. No local mail server required." },
          { icon: "📄", title: "Google Docs", desc: "Online document editing with real-time global collaboration." },
          { icon: "📦", title: "Dropbox", desc: "Cloud file storage and seamless cross-device sharing service." }
        ].map((app, i) => (
          <motion.div key={i} variants={rightItem} className="glass-panel p-6 rounded-3xl border-r-8 border-rose-400 flex items-center gap-6 hover:scale-105 hover:-translate-x-2 transition-transform shadow-[0_10px_30px_rgba(0,0,0,0.05)] cursor-default bg-white/60">
            <div className="text-5xl bg-white p-4 rounded-2xl shadow-sm border border-slate-100 shrink-0">
              {app.icon}
            </div>
            <div>
              <h3 className="text-3xl font-bold text-slate-800 mb-2">{app.title}</h3>
              <p className="text-lg text-slate-600 leading-snug">{app.desc}</p>
            </div>
          </motion.div>
        ))}
      </motion.div>
      
    </div>
  );
}