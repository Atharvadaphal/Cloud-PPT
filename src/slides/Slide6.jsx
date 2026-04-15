import React from 'react';
import { motion } from 'framer-motion';
import { MonitorSmartphone, Code2, ServerCog } from 'lucide-react';

export default function Slide6() {
  const container = {
    show: { transition: { staggerChildren: 0.15 } }
  };

  const leftItem = {
    hidden: { opacity: 0, x: -40 },
    show: { opacity: 1, x: 0, transition: { type: "spring", stiffness: 100, damping: 20 } }
  };

  // Custom function to perfectly time the bottom-up pyramid build
  const pyramidItem = (delay) => ({
    hidden: { opacity: 0, y: 40, scale: 0.95 },
    show: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", stiffness: 100, damping: 15, delay } }
  });

  return (
    <div className="absolute w-[90%] max-w-7xl h-[85vh] flex items-center justify-center z-10">
      
      <div className="grid md:grid-cols-[1fr,auto] gap-16 items-center w-full">
        
        {/* Left Side: Definition & Context */}
        <motion.div variants={container} initial="hidden" animate="show" className="flex flex-col gap-5 pr-10">
          
          <motion.div variants={leftItem} className="text-slate-500 font-bold tracking-widest uppercase text-xs mb-[-10px]">
            Architecture Hierarchy
          </motion.div>
          
          <motion.h2 variants={leftItem} className="text-6xl font-extrabold text-slate-950 leading-tight">
            Cloud Service <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-500 via-purple-500 to-blue-600">Models</span>
          </motion.h2>
          
          <motion.p variants={leftItem} className="text-xl text-slate-700 leading-relaxed max-w-2xl mt-2">
            Cloud computing services are categorized into three primary service models based on the level of <strong className="text-slate-950">control, flexibility, and management</strong> provided to users.
          </motion.p>
          
          <motion.div variants={leftItem} className="mt-5 p-7 bg-white/60 border border-slate-200 rounded-3xl shadow-[0_10px_30px_rgba(0,0,0,0.03)] backdrop-blur-sm relative overflow-hidden group max-w-xl">
             <div className="absolute -right-8 -top-8 w-24 h-24 bg-slate-100 rounded-full blur-3xl group-hover:bg-slate-200 transition-colors pointer-events-none"></div>
             <h3 className="text-xl font-bold text-slate-900 mb-1.5 relative z-10">Who uses what?</h3>
             <p className="text-base text-slate-600 relative z-10 leading-relaxed">
               Each model serves entirely different types of users, ranging from deep-level system administrators building infrastructure, up to end-users just checking their email.
             </p>
          </motion.div>

        </motion.div>

        {/* Right Side: Rich Gradient Pyramid Infographic */}
        <div className="relative flex items-center justify-center py-8">
           
           {/* Subtle Background Flow Glow */}
           <div className="absolute inset-0 bg-gradient-to-b from-rose-200/50 via-purple-200/50 to-blue-200/50 rounded-full blur-[100px] pointer-events-none"></div>
           
           {/* The Pyramid Stack (Zero Overlap, Flex Gap) */}
           <div className="w-[450px] flex flex-col items-center gap-3 relative z-10">
              
              {/* Layer 3: SaaS (Top) - Delays until last */}
              <motion.div variants={pyramidItem(0.7)} initial="hidden" animate="show" className="w-[60%]">
                  <div className="bg-gradient-to-r from-rose-500 to-rose-400 p-5 rounded-2xl border border-rose-300 shadow-[0_15px_30px_rgba(244,63,94,0.3)] flex flex-col items-center text-center gap-2 hover:-translate-y-1.5 transition-transform cursor-default">
                      <MonitorSmartphone className="text-white/90 w-8 h-8 mb-0.5" />
                      <h3 className="text-2xl font-bold text-white tracking-tight">SaaS</h3>
                      <p className="text-xs text-rose-100 font-medium">Software Apps</p>
                      <div className="mt-1.5 bg-rose-900/40 px-3 py-1 rounded-full text-xs font-bold text-white uppercase tracking-wider border border-rose-400/50 backdrop-blur-md">
                          End Users
                      </div>
                  </div>
              </motion.div>

              {/* Layer 2: PaaS (Middle) - Delays until second */}
              <motion.div variants={pyramidItem(0.5)} initial="hidden" animate="show" className="w-[80%]">
                  <div className="bg-gradient-to-r from-purple-600 to-purple-500 p-5 rounded-2xl border border-purple-400 shadow-[0_15px_30px_rgba(168,85,247,0.3)] flex flex-col items-center text-center gap-2 hover:-translate-y-1.5 transition-transform cursor-default">
                      <Code2 className="text-white/90 w-8 h-8 mb-0.5" />
                      <h3 className="text-2xl font-bold text-white tracking-tight">PaaS</h3>
                      <p className="text-xs text-purple-100 font-medium">Dev Platforms</p>
                      <div className="mt-1.5 bg-purple-900/40 px-3 py-1 rounded-full text-xs font-bold text-white uppercase tracking-wider border border-purple-400/50 backdrop-blur-md">
                          Developers
                      </div>
                  </div>
              </motion.div>

              {/* Layer 1: IaaS (Bottom) - Animates first */}
              <motion.div variants={pyramidItem(0.3)} initial="hidden" animate="show" className="w-full">
                  <div className="bg-gradient-to-r from-blue-700 to-blue-500 p-5 rounded-2xl border border-blue-400 shadow-[0_15px_40px_rgba(59,130,246,0.35)] flex flex-col items-center text-center gap-2 hover:-translate-y-1.5 transition-transform cursor-default">
                      <ServerCog className="text-white/90 w-8 h-8 mb-0.5" />
                      <h3 className="text-2xl font-bold text-white tracking-tight">IaaS</h3>
                      <p className="text-xs text-blue-100 font-medium">Infrastructure</p>
                      <div className="mt-1.5 bg-blue-900/40 px-3 py-1 rounded-full text-xs font-bold text-white uppercase tracking-wider border border-blue-400/50 backdrop-blur-md">
                          IT Admins
                      </div>
                  </div>
              </motion.div>

           </div>
        </div>
        
      </div>
    </div>
  );
}