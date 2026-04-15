import React from 'react';
import { motion } from 'framer-motion';
import { Server, Cloud, TrendingDown, TrendingUp, DollarSign, Wrench, ShieldCheck, Zap } from 'lucide-react';

export default function Slide4() {
  const container = {
    show: { transition: { staggerChildren: 0.15 } }
  };

  const rowVariant = {
    hidden: { opacity: 0, y: 30, scale: 0.95 },
    show: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", stiffness: 100, damping: 15 } }
  };

  const comparisons = [
    {
      tradIcon: <DollarSign className="w-8 h-8 text-orange-500" />,
      tradTitle: "CapEx Expenditure",
      tradDesc: "Massive upfront investment required before deployment.",
      cloudIcon: <Zap className="w-8 h-8 text-blue-500" />,
      cloudTitle: "OpEx Expenditure",
      cloudDesc: "Pay-as-you-go. Billed only for exact consumption."
    },
    {
      tradIcon: <Wrench className="w-8 h-8 text-orange-500" />,
      tradTitle: "Physical Maintenance",
      tradDesc: "Teams manually replace hardware and manage cooling.",
      cloudIcon: <ShieldCheck className="w-8 h-8 text-blue-500" />,
      cloudTitle: "Managed Hardware",
      cloudDesc: "Provider completely handles security, power, and patching."
    },
    {
      tradIcon: <TrendingDown className="w-8 h-8 text-orange-500" />,
      tradTitle: "Rigid Scalability",
      tradDesc: "Capacity planning takes weeks of ordering and racking.",
      cloudIcon: <TrendingUp className="w-8 h-8 text-blue-500" />,
      cloudTitle: "Infinite Auto-Scaling",
      cloudDesc: "Compute nodes provisioned instantly via API for spikes."
    }
  ];

  return (
    <div className="absolute w-[95%] max-w-7xl h-[85vh] flex flex-col justify-center items-center z-10">
      
      {/* Background Glowing Aura */}
      <div className="absolute w-[800px] h-[800px] bg-gradient-to-r from-orange-400/5 via-neutral-100/5 to-blue-500/5 rounded-full blur-[100px] pointer-events-none z-0"></div>

      {/* Header Section */}
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ type: "spring", bounce: 0.3 }} className="text-center mb-10 z-10 w-full relative">
        <div className="text-slate-400 font-bold tracking-widest uppercase text-xs mb-2">The Paradigm Shift</div>
        <h2 className="text-5xl lg:text-6xl font-extrabold text-slate-900 leading-tight">
          Traditional IT vs Cloud
        </h2>
      </motion.div>

      {/* Main Grid Container (Card Rows) */}
      <motion.div variants={container} initial="hidden" animate="show" className="w-full max-w-6xl flex flex-col gap-4 px-4 z-10">

        {/* Master Column Headers */}
        <motion.div variants={rowVariant} className="grid grid-cols-[1fr_auto_1fr] gap-6 items-center mb-2">
          <div className="flex items-center justify-end gap-4 pr-2 lg:pr-6">
            <h3 className="text-3xl font-bold text-slate-800">Traditional IT</h3>
            <Server className="w-10 h-10 text-orange-500" />
          </div>
          <div className="w-12"></div> {/* Invisible spacer for VS spine */}
          <div className="flex items-center justify-start gap-4 pl-2 lg:pl-6">
            <Cloud className="w-10 h-10 text-blue-500" />
            <h3 className="text-3xl font-bold text-slate-800">Cloud Computing</h3>
          </div>
        </motion.div>

        {/* Individual Comparison Cards (Rows) */}
        {comparisons.map((item, i) => (
          <motion.div key={i} variants={rowVariant} className="grid grid-cols-[1fr_auto_1fr] gap-4 lg:gap-6 items-center group">
            
            {/* Left Card: Traditional */}
            <div className="bg-white/80 backdrop-blur-xl p-6 rounded-[2rem] border border-orange-100 shadow-[0_10px_30px_rgba(249,115,22,0.06)] flex items-center justify-end gap-5 text-right hover:-translate-y-1 hover:border-orange-300 hover:shadow-[0_15px_35px_rgba(249,115,22,0.1)] transition-all">
              <div>
                <h4 className="text-xl font-bold text-slate-800 mb-1">{item.tradTitle}</h4>
                <p className="text-slate-600 leading-relaxed text-sm lg:text-base">{item.tradDesc}</p>
              </div>
              <div className="bg-orange-50 p-3.5 rounded-2xl flex-shrink-0 border border-orange-100">
                {item.tradIcon}
              </div>
            </div>

            {/* Center Spine: VS Badge */}
            <div className="w-12 h-12 rounded-full bg-slate-900 flex items-center justify-center font-black text-white italic tracking-wider shadow-lg border-4 border-[#f8fafc] z-10 flex-shrink-0 group-hover:scale-110 group-hover:bg-slate-800 transition-all">
              VS
            </div>

            {/* Right Card: Cloud */}
            <div className="bg-white/80 backdrop-blur-xl p-6 rounded-[2rem] border border-blue-100 shadow-[0_10px_30px_rgba(59,130,246,0.06)] flex items-center justify-start gap-5 text-left hover:-translate-y-1 hover:border-blue-300 hover:shadow-[0_15px_35px_rgba(59,130,246,0.1)] transition-all">
              <div className="bg-blue-50 p-3.5 rounded-2xl flex-shrink-0 border border-blue-100">
                {item.cloudIcon}
              </div>
              <div>
                <h4 className="text-xl font-bold text-slate-800 mb-1">{item.cloudTitle}</h4>
                <p className="text-slate-600 leading-relaxed text-sm lg:text-base">{item.cloudDesc}</p>
              </div>
            </div>
            
          </motion.div>
        ))}

      </motion.div>
    </div>
  );
}