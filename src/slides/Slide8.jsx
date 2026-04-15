import React from 'react';
import { motion } from 'framer-motion';
import { Code, Box, Layers, Server, CloudLightning } from 'lucide-react';

export default function Slide8() {
  const container = {
    show: { transition: { staggerChildren: 0.15 } }
  };

  // Stack building animation (slides up and bounces)
  const leftItem = {
    hidden: { opacity: 0, y: 50 },
    show: { opacity: 1, y: 0, transition: { type: "spring", bounce: 0.4 } }
  };

  // Text sliding from the right
  const rightItem = {
    hidden: { opacity: 0, x: 50 },
    show: { opacity: 1, x: 0, transition: { type: "spring", bounce: 0.4 } }
  };

  return (
    <div className="absolute w-[95%] max-w-7xl z-10 grid md:grid-cols-2 gap-16 items-center">
      
      {/* Left Side: The Animated Tech Stack Diagram */}
      <motion.div variants={container} initial="hidden" animate="show" className="relative flex justify-center py-10">
         {/* Massive Glowing Background Aura */}
         <div className="absolute w-full h-full bg-purple-400/20 rounded-full blur-[100px] pointer-events-none"></div>
         
         <div className="w-full max-w-md flex flex-col gap-4 relative z-10">
            
            {/* Layer 4: Application (User Managed - White Glass) */}
            <motion.div variants={leftItem} className="bg-white/95 backdrop-blur-xl p-6 rounded-2xl border-2 border-purple-200 shadow-[0_15px_35px_rgba(168,85,247,0.2)] flex items-center gap-5 hover:-translate-y-2 transition-transform cursor-default relative overflow-hidden group">
               <div className="absolute right-0 top-0 w-24 h-24 bg-purple-50 rounded-full blur-2xl group-hover:bg-purple-100 transition-colors"></div>
               <div className="bg-purple-100 p-4 rounded-xl z-10"><Code className="text-purple-600 w-8 h-8" /></div>
               <div className="flex-grow z-10">
                 <h3 className="text-2xl font-bold text-slate-800">Application</h3>
                 <p className="text-xs text-purple-600 font-bold uppercase tracking-widest mt-1">You Manage This</p>
               </div>
            </motion.div>

            {/* Downward Arrow indicator (Optional visual flow) */}
            <motion.div variants={leftItem} className="w-full flex justify-center -my-1 opacity-50">
               <div className="w-1 h-6 bg-purple-300 rounded-full"></div>
            </motion.div>

            {/* Layer 3: Runtime */}
            <motion.div variants={leftItem} className="bg-gradient-to-r from-purple-500 to-purple-400 p-6 rounded-2xl border border-purple-300 shadow-lg flex items-center gap-5">
               <div className="bg-white/20 p-4 rounded-xl"><Box className="text-white w-7 h-7" /></div>
               <div className="flex-grow">
                 <h3 className="text-2xl font-bold text-white">Runtime Environment</h3>
               </div>
            </motion.div>

            {/* Layer 2: Middleware */}
            <motion.div variants={leftItem} className="bg-gradient-to-r from-purple-600 to-purple-500 p-6 rounded-2xl border border-purple-400 shadow-lg flex items-center gap-5">
               <div className="bg-white/20 p-4 rounded-xl"><Layers className="text-white w-7 h-7" /></div>
               <div className="flex-grow">
                 <h3 className="text-2xl font-bold text-white">Middleware</h3>
               </div>
            </motion.div>

            {/* Layer 1: Cloud Platform (Deep Purple Base) */}
            <motion.div variants={leftItem} className="bg-gradient-to-r from-purple-800 to-purple-700 p-6 rounded-2xl border border-purple-600 shadow-2xl flex items-center gap-5">
               <div className="bg-white/20 p-4 rounded-xl"><Server className="text-white w-7 h-7" /></div>
               <div className="flex-grow">
                 <h3 className="text-2xl font-bold text-white">Cloud Platform</h3>
                 <p className="text-xs text-purple-300 font-bold uppercase tracking-widest mt-1">Provider Manages This</p>
               </div>
            </motion.div>

         </div>
      </motion.div>

      {/* Right Side: Text & Definition */}
      <motion.div variants={container} initial="hidden" animate="show" className="flex flex-col gap-6">
        
        <motion.div variants={rightItem} className="text-purple-500 font-bold tracking-widest uppercase text-sm mb-[-10px]">
          Service Model 2
        </motion.div>
        
        <motion.h2 variants={rightItem} className="text-6xl font-bold text-slate-900 leading-tight">
          Platform as a Service <br/><span className="text-purple-600">(PaaS)</span>
        </motion.h2>
        
        <motion.p variants={rightItem} className="text-2xl text-slate-600 leading-relaxed">
          PaaS provides a complete environment for application development. Developers can focus entirely on <strong className="text-slate-900">writing code</strong> without worrying about managing servers, operating systems, or underlying infrastructure.
        </motion.p>
        
        {/* Sleek Examples Dock */}
        <motion.div variants={rightItem} className="mt-6 glass-panel p-8 rounded-3xl border-l-8 border-purple-500 relative overflow-hidden group bg-white/60">
          <div className="absolute -right-10 -top-10 w-40 h-40 bg-purple-100 rounded-full blur-3xl group-hover:bg-purple-200 transition-colors pointer-events-none"></div>
          
          <div className="flex items-center gap-3 mb-5 z-10 relative">
            <div className="bg-purple-100 p-2 rounded-lg">
                <CloudLightning className="text-purple-600 w-5 h-5" />
            </div>
            <h4 className="text-sm font-bold text-slate-500 uppercase tracking-widest">Industry Examples</h4>
          </div>
          
          <div className="flex flex-wrap gap-4 relative z-10">
            <span className="px-6 py-3 bg-white border border-slate-200 rounded-xl text-xl font-bold text-slate-700 shadow-sm hover:border-purple-300 hover:text-purple-600 transition-colors cursor-default">Google App Engine</span>
            <span className="px-6 py-3 bg-white border border-slate-200 rounded-xl text-xl font-bold text-slate-700 shadow-sm hover:border-purple-300 hover:text-purple-600 transition-colors cursor-default">Heroku</span>
            <span className="px-6 py-3 bg-white border border-slate-200 rounded-xl text-xl font-bold text-slate-700 shadow-sm hover:border-purple-300 hover:text-purple-600 transition-colors cursor-default">Azure App Services</span>
          </div>
        </motion.div>

      </motion.div>
      
    </div>
  );
}