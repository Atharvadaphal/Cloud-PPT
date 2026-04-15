import React from 'react';
import { motion } from 'framer-motion';
import { Globe, ShieldCheck, Layers } from 'lucide-react';

export default function Slide10() {
  const container = {
    show: { transition: { staggerChildren: 0.2 } }
  };

  const item = {
    hidden: { opacity: 0, y: 80, scale: 0.9 },
    show: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", bounce: 0.4, duration: 1 } }
  };

  return (
    <div className="absolute w-[95%] max-w-7xl h-[85vh] flex flex-col items-center justify-center z-10">
      
      {/* Animated Header */}
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-slate-400 font-bold tracking-widest uppercase mb-4">
        Deployment Architectures
      </motion.div>
      <motion.h2 initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2, type: "spring" }} className="text-5xl lg:text-6xl font-extrabold mb-12 text-slate-900 text-center">
        Where does your cloud live?
      </motion.h2>

      {/* Background Venn Diagram Glows representing the blending of models */}
      <div className="absolute top-[40%] left-[20%] w-96 h-96 bg-blue-400/20 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute top-[40%] right-[20%] w-96 h-96 bg-orange-400/20 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute top-[40%] left-[35%] w-96 h-96 bg-purple-400/20 rounded-full blur-[100px] pointer-events-none mix-blend-multiply"></div>

      {/* Massive Staggered Cards */}
      <motion.div variants={container} initial="hidden" animate="show" className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
        
        {/* 1. Public Cloud (Cool Blue) */}
        <motion.div variants={item} className="relative bg-white/80 backdrop-blur-2xl p-8 rounded-[2.5rem] border border-blue-100 shadow-[0_20px_40px_rgba(59,130,246,0.1)] flex flex-col h-full min-h-[480px] hover:-translate-y-3 transition-transform duration-500 overflow-hidden group">
          <div className="absolute -right-10 -top-10 w-40 h-40 bg-blue-100 rounded-full blur-2xl group-hover:bg-blue-200 transition-colors"></div>
          
          <div className="bg-blue-50 w-20 h-20 rounded-2xl flex items-center justify-center mb-6 border border-blue-100 z-10">
            <Globe className="w-10 h-10 text-blue-600" />
          </div>
          
          <div className="flex-grow z-10">
            <h3 className="text-3xl font-bold mb-3 text-slate-800">Public Cloud</h3>
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-blue-100 text-blue-700 mb-6">Multi-Tenant</span>
            <p className="text-xl text-slate-600 leading-relaxed">
              Services offered over the internet and shared among multiple organizations. It acts like an apartment building—highest scalability and lowest cost.
            </p>
          </div>

          <div className="mt-8 p-5 rounded-2xl bg-slate-50 border border-slate-100 z-10">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Examples</p>
            <p className="text-lg text-slate-800 font-semibold">AWS, Google Cloud, Azure</p>
          </div>
        </motion.div>

        {/* 2. Hybrid Cloud (Purple / The Blend) */}
        <motion.div variants={item} className="relative bg-white/90 backdrop-blur-2xl p-8 rounded-[2.5rem] border-2 border-purple-200 shadow-[0_20px_50px_rgba(168,85,247,0.15)] flex flex-col h-full min-h-[480px] hover:-translate-y-3 transition-transform duration-500 overflow-hidden group scale-105 z-20">
          <div className="absolute -right-10 -top-10 w-40 h-40 bg-purple-100 rounded-full blur-2xl group-hover:bg-purple-200 transition-colors"></div>
          
          <div className="bg-purple-50 w-20 h-20 rounded-2xl flex items-center justify-center mb-6 border border-purple-100 z-10">
            <Layers className="w-10 h-10 text-purple-600" />
          </div>
          
          <div className="flex-grow z-10">
            <h3 className="text-3xl font-bold mb-3 text-slate-800">Hybrid Cloud</h3>
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-purple-100 text-purple-700 mb-6">Best of Both</span>
            <p className="text-xl text-slate-600 leading-relaxed">
              A combination of public and private systems. Keep your highly sensitive customer data in your Private Cloud, but run your public website on the Public Cloud.
            </p>
          </div>

          <div className="mt-8 p-5 rounded-2xl bg-purple-50/50 border border-purple-100 z-10">
            <p className="text-xs font-bold text-purple-400 uppercase tracking-widest mb-1">Examples</p>
            <p className="text-lg text-slate-800 font-semibold">AWS Outposts, Google Anthos</p>
          </div>
        </motion.div>

        {/* 3. Private Cloud (Warm Orange) */}
        <motion.div variants={item} className="relative bg-white/80 backdrop-blur-2xl p-8 rounded-[2.5rem] border border-orange-100 shadow-[0_20px_40px_rgba(249,115,22,0.1)] flex flex-col h-full min-h-[480px] hover:-translate-y-3 transition-transform duration-500 overflow-hidden group">
          <div className="absolute -right-10 -top-10 w-40 h-40 bg-orange-100 rounded-full blur-2xl group-hover:bg-orange-200 transition-colors"></div>
          
          <div className="bg-orange-50 w-20 h-20 rounded-2xl flex items-center justify-center mb-6 border border-orange-100 z-10">
            <ShieldCheck className="w-10 h-10 text-orange-500" />
          </div>
          
          <div className="flex-grow z-10">
            <h3 className="text-3xl font-bold mb-3 text-slate-800">Private Cloud</h3>
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-orange-100 text-orange-700 mb-6">Single-Tenant</span>
            <p className="text-xl text-slate-600 leading-relaxed">
              Dedicated infrastructure built for a single organization. It acts like owning a private house—maximum control and enterprise-grade security.
            </p>
          </div>

          <div className="mt-8 p-5 rounded-2xl bg-slate-50 border border-slate-100 z-10">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Examples</p>
            <p className="text-lg text-slate-800 font-semibold">Internal Data Centers, VMware</p>
          </div>
        </motion.div>

      </motion.div>
    </div>
  );
}