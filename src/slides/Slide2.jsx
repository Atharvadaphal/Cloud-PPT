import React from 'react';
import { motion } from 'framer-motion';
import { Server, Database, Globe } from 'lucide-react';

export default function Slide2() {
  const container = {
    show: { transition: { staggerChildren: 0.15 } }
  };

  const item = {
    hidden: { opacity: 0, y: 40, scale: 0.95 },
    show: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", stiffness: 100, damping: 15 } }
  };

  return (
    <div className="absolute w-[95%] max-w-7xl h-[85vh] flex flex-col justify-center items-center z-10">

      {/* Background Ambient Glows */}
      <div className="absolute top-[20%] left-[20%] w-96 h-96 bg-blue-400/10 rounded-full blur-[100px] pointer-events-none z-0"></div>
      <div className="absolute bottom-[20%] right-[20%] w-96 h-96 bg-purple-500/10 rounded-full blur-[100px] pointer-events-none z-0"></div>

      {/* Header Section */}
      <motion.div initial={{ opacity: 0, y: -30 }} animate={{ opacity: 1, y: 0 }} transition={{ type: "spring", bounce: 0.3 }} className="text-center mb-16 z-10 w-full relative">
        <div className="text-slate-400 font-bold tracking-widest uppercase text-sm mb-3">The Basics</div>
        <h2 className="text-6xl lg:text-7xl font-extrabold text-slate-900 leading-tight tracking-tight">
          What is Cloud Computing?
        </h2>
        <p className="text-2xl text-slate-600 mt-6 max-w-4xl mx-auto leading-relaxed">
          Instead of running apps or storing data on your local hard drive, you access <strong className="text-slate-900">massive, specialized server farms</strong> over the internet.
        </p>
      </motion.div>

      {/* 3-Card Grid */}
      <motion.div variants={container} initial="hidden" animate="show" className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 w-full px-4 z-10">

        {/* Card 1: Compute (Blue) */}
        <motion.div variants={item} className="relative bg-white/80 backdrop-blur-xl p-10 lg:p-12 rounded-[2.5rem] border border-blue-100 shadow-[0_15px_40px_rgba(59,130,246,0.08)] border-b-8 border-b-blue-500 flex flex-col items-center text-center hover:-translate-y-2 hover:shadow-[0_25px_50px_rgba(59,130,246,0.15)] transition-all duration-300 group overflow-hidden">
          <div className="absolute -top-12 -right-12 w-40 h-40 bg-blue-50 rounded-full blur-3xl group-hover:bg-blue-100 transition-colors pointer-events-none z-0"></div>
          
          <div className="bg-blue-50 p-5 rounded-3xl mb-6 border border-blue-100 relative z-10 shadow-inner">
            <Server className="w-12 h-12 text-blue-600" />
          </div>
          
          <h3 className="text-3xl font-bold text-slate-800 mb-4 relative z-10">Remote Servers</h3>
          <p className="text-lg text-slate-600 leading-relaxed relative z-10">
            Powerful computing machines located in highly secure, climate-controlled data centers that execute your code.
          </p>
        </motion.div>

        {/* Card 2: Storage (Purple) */}
        <motion.div variants={item} className="relative bg-white/80 backdrop-blur-xl p-10 lg:p-12 rounded-[2.5rem] border border-purple-100 shadow-[0_15px_40px_rgba(168,85,247,0.08)] border-b-8 border-b-purple-500 flex flex-col items-center text-center hover:-translate-y-2 hover:shadow-[0_25px_50px_rgba(168,85,247,0.15)] transition-all duration-300 group overflow-hidden">
          <div className="absolute -top-12 -right-12 w-40 h-40 bg-purple-50 rounded-full blur-3xl group-hover:bg-purple-100 transition-colors pointer-events-none z-0"></div>
          
          <div className="bg-purple-50 p-5 rounded-3xl mb-6 border border-purple-100 relative z-10 shadow-inner">
            <Database className="w-12 h-12 text-purple-600" />
          </div>
          
          <h3 className="text-3xl font-bold text-slate-800 mb-4 relative z-10">Massive Storage</h3>
          <p className="text-lg text-slate-600 leading-relaxed relative z-10">
            Infinitely scalable databases and file storage systems that keep your data redundant, safe, and backed up.
          </p>
        </motion.div>

        {/* Card 3: Network (Rose) */}
        <motion.div variants={item} className="relative bg-white/80 backdrop-blur-xl p-10 lg:p-12 rounded-[2.5rem] border border-rose-100 shadow-[0_15px_40px_rgba(244,63,94,0.08)] border-b-8 border-b-rose-500 flex flex-col items-center text-center hover:-translate-y-2 hover:shadow-[0_25px_50px_rgba(244,63,94,0.15)] transition-all duration-300 group overflow-hidden">
          <div className="absolute -top-12 -right-12 w-40 h-40 bg-rose-50 rounded-full blur-3xl group-hover:bg-rose-100 transition-colors pointer-events-none z-0"></div>
          
          <div className="bg-rose-50 p-5 rounded-3xl mb-6 border border-rose-100 relative z-10 shadow-inner">
            <Globe className="w-12 h-12 text-rose-600" />
          </div>
          
          <h3 className="text-3xl font-bold text-slate-800 mb-4 relative z-10">Global Access</h3>
          <p className="text-lg text-slate-600 leading-relaxed relative z-10">
            The bridge that connects you. Access your entire infrastructure and services instantly from anywhere in the world.
          </p>
        </motion.div>

      </motion.div>
    </div>
  );
}