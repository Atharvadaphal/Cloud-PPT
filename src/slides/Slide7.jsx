import React from 'react';
import { motion } from 'framer-motion';
import { Layout, Terminal, Box, HardDrive, Cpu, Layers } from 'lucide-react';

export default function Slide7() {
  const container = {
    show: { transition: { staggerChildren: 0.15 } }
  };

  // Stack building animation
  const rightItem = {
    hidden: { opacity: 0, y: 50 },
    show: { opacity: 1, y: 0, transition: { type: "spring", bounce: 0.4 } }
  };

  // Text sliding from the left
  const leftItem = {
    hidden: { opacity: 0, x: -50 },
    show: { opacity: 1, x: 0, transition: { type: "spring", bounce: 0.4 } }
  };

  return (
    <div className="absolute w-[95%] max-w-7xl z-10 grid md:grid-cols-2 gap-16 items-center">
      
      {/* Left Side: Text & Definition */}
      <motion.div variants={container} initial="hidden" animate="show" className="flex flex-col gap-6">
        
        <motion.div variants={leftItem} className="text-blue-500 font-bold tracking-widest uppercase text-sm mb-[-10px]">
          Service Model 1
        </motion.div>
        
        <motion.h2 variants={leftItem} className="text-6xl font-bold text-slate-900 leading-tight">
          Infrastructure as a Service <br/><span className="text-blue-600">(IaaS)</span>
        </motion.h2>
        
        <motion.p variants={leftItem} className="text-2xl text-slate-600 leading-relaxed">
          IaaS provides virtualized computing resources, including servers, storage, and networking. Organizations install operating systems and applications, providing <strong className="text-slate-900">maximum flexibility and control</strong>.
        </motion.p>
        
        {/* Sleek Examples Dock */}
        <motion.div variants={leftItem} className="mt-4 glass-panel p-8 rounded-3xl border-l-8 border-blue-500 relative overflow-hidden group bg-white/60">
          <div className="absolute -right-10 -top-10 w-40 h-40 bg-blue-100 rounded-full blur-3xl group-hover:bg-blue-200 transition-colors pointer-events-none"></div>
          
          <div className="flex items-center gap-3 mb-5 z-10 relative">
            <div className="bg-blue-100 p-2 rounded-lg">
                <Cpu className="text-blue-600 w-5 h-5" />
            </div>
            <h4 className="text-sm font-bold text-slate-500 uppercase tracking-widest">Industry Examples</h4>
          </div>
          
          <div className="flex flex-wrap gap-4 relative z-10">
            <span className="px-5 py-2.5 bg-white border border-slate-200 rounded-xl text-lg font-bold text-slate-700 shadow-sm hover:border-blue-300 hover:text-blue-600 transition-colors cursor-default">Amazon EC2</span>
            <span className="px-5 py-2.5 bg-white border border-slate-200 rounded-xl text-lg font-bold text-slate-700 shadow-sm hover:border-blue-300 hover:text-blue-600 transition-colors cursor-default">Google Compute Engine</span>
            <span className="px-5 py-2.5 bg-white border border-slate-200 rounded-xl text-lg font-bold text-slate-700 shadow-sm hover:border-blue-300 hover:text-blue-600 transition-colors cursor-default">Azure Virtual Machines</span>
          </div>
        </motion.div>

      </motion.div>

      {/* Right Side: The Corrected Tech Stack Diagram */}
      <motion.div variants={container} initial="hidden" animate="show" className="relative flex justify-center py-6">
         {/* Glowing Background Aura */}
         <div className="absolute w-full h-full bg-blue-400/20 rounded-full blur-[100px] pointer-events-none"></div>
         
         <div className="w-full max-w-md flex flex-col gap-3 relative z-10">
            
            {/* Layer 5: Application (User Managed) */}
            <motion.div variants={rightItem} className="bg-white/95 backdrop-blur-xl p-5 rounded-2xl border-2 border-blue-200 shadow-[0_10px_20px_rgba(59,130,246,0.15)] flex items-center gap-4 hover:-translate-y-1 transition-transform cursor-default relative overflow-hidden group">
               <div className="absolute right-0 top-0 w-24 h-24 bg-blue-50 rounded-full blur-2xl group-hover:bg-blue-100 transition-colors"></div>
               <div className="bg-blue-100 p-3 rounded-xl z-10"><Layout className="text-blue-600 w-6 h-6" /></div>
               <div className="flex-grow z-10">
                 <h3 className="text-xl font-bold text-slate-800">Applications</h3>
                 <p className="text-[11px] text-blue-600 font-bold uppercase tracking-widest mt-1">You Manage This</p>
               </div>
            </motion.div>

            {/* Layer 4: Operating System (User Managed) */}
            <motion.div variants={rightItem} className="bg-white/80 backdrop-blur-xl p-5 rounded-2xl border border-blue-200 shadow-md flex items-center gap-4 hover:-translate-y-1 transition-transform cursor-default">
               <div className="bg-blue-50 p-3 rounded-xl z-10"><Terminal className="text-blue-500 w-6 h-6" /></div>
               <div className="flex-grow z-10">
                 <h3 className="text-xl font-bold text-slate-800">Operating System</h3>
               </div>
            </motion.div>

            {/* Layer 3: Virtual Machines (User Managed) - CORRECTED */}
            <motion.div variants={rightItem} className="bg-white/80 backdrop-blur-xl p-5 rounded-2xl border border-blue-200 shadow-md flex items-center gap-4 hover:-translate-y-1 transition-transform cursor-default">
               <div className="bg-blue-50 p-3 rounded-xl z-10"><Box className="text-blue-400 w-6 h-6" /></div>
               <div className="flex-grow z-10">
                 <h3 className="text-xl font-bold text-slate-800">Virtual Machines</h3>
                 <p className="text-[11px] text-blue-500 font-bold uppercase tracking-widest mt-1">Config & Software</p>
               </div>
            </motion.div>

            {/* --- CORRECTED LINE OF RESPONSIBILITY --- */}
            <motion.div variants={rightItem} className="w-full flex items-center gap-4 my-1 opacity-70">
               <div className="h-px bg-slate-400 flex-grow border-t border-dashed border-slate-400"></div>
               <span className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">Provider Boundary</span>
               <div className="h-px bg-slate-400 flex-grow border-t border-dashed border-slate-400"></div>
            </motion.div>

            {/* Layer 2: Virtualization / Hypervisor (Provider Managed) */}
            <motion.div variants={rightItem} className="bg-gradient-to-r from-blue-500 to-blue-400 p-5 rounded-2xl border border-blue-300 shadow-lg flex items-center gap-4">
               <div className="bg-white/20 p-3 rounded-xl"><Layers className="text-white w-6 h-6" /></div>
               <div className="flex-grow">
                 <h3 className="text-xl font-bold text-white">Virtualization / Hypervisor</h3>
                 <p className="text-[11px] text-blue-100 font-bold uppercase tracking-widest mt-1">Provider Manages This</p>
               </div>
            </motion.div>

            {/* Layer 1: Physical Infrastructure (Provider Managed) */}
            <motion.div variants={rightItem} className="bg-gradient-to-r from-blue-800 to-blue-700 p-5 rounded-2xl border border-blue-600 shadow-2xl flex items-center gap-4">
               <div className="bg-white/20 p-3 rounded-xl"><HardDrive className="text-white w-6 h-6" /></div>
               <div className="flex-grow">
                 <h3 className="text-xl font-bold text-white">Physical Infrastructure</h3>
                 <p className="text-[11px] text-blue-300 font-bold uppercase tracking-widest mt-1">Servers, Storage, Network</p>
               </div>
            </motion.div>

         </div>
      </motion.div>
      
    </div>
  );
}   