import React from 'react';
import { motion } from 'framer-motion';

export default function Slide5() {
  const container = {
    show: { transition: { staggerChildren: 0.1 } }
  };

  const item = {
    hidden: { opacity: 0, y: 40, scale: 0.95 },
    show: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", stiffness: 100, damping: 15 } }
  };

  const characteristics = [
    {
      num: "01",
      title: "On-Demand Self Service",
      desc: "Instantly provision computing capabilities automatically without requiring human interaction.",
      accent: "border-t-amber-400",
      badgeBg: "bg-amber-50",
      badgeText: "text-amber-600"
    },
    {
      num: "02",
      title: "Broad Network Access",
      desc: "Access your infrastructure and services from any device, anywhere in the world.",
      accent: "border-t-blue-500",
      badgeBg: "bg-blue-50",
      badgeText: "text-blue-600"
    },
    {
      num: "03",
      title: "Resource Pooling",
      desc: "Shared infrastructure efficiently serves multiple customers using a multi-tenant model.",
      accent: "border-t-rose-500",
      badgeBg: "bg-rose-50",
      badgeText: "text-rose-600"
    },
    {
      num: "04",
      title: "Rapid Elasticity",
      desc: "Instantly scale resources up during traffic spikes and down during quiet periods.",
      accent: "border-t-emerald-500",
      badgeBg: "bg-emerald-50",
      badgeText: "text-emerald-600"
    },
    {
      num: "05",
      title: "Measured Service",
      desc: "Pay strictly for what you consume with automatic resource metering and tracking.",
      accent: "border-t-purple-500",
      badgeBg: "bg-purple-50",
      badgeText: "text-purple-600"
    },
    {
      num: "06",
      title: "High Availability",
      desc: "Built-in redundancy ensures continuous operation and prevents single points of failure.",
      accent: "border-t-cyan-500",
      badgeBg: "bg-cyan-50",
      badgeText: "text-cyan-600"
    }
  ];

  return (
    <div className="absolute w-[95%] max-w-7xl h-[85vh] flex flex-col justify-center items-center z-10">
      
      {/* Background Ambient Glows */}
      <div className="absolute top-[20%] left-[10%] w-96 h-96 bg-amber-400/10 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-[20%] right-[10%] w-96 h-96 bg-blue-500/10 rounded-full blur-[100px] pointer-events-none"></div>

      {/* Header Section */}
      <motion.div initial={{ opacity: 0, y: -30 }} animate={{ opacity: 1, y: 0 }} transition={{ type: "spring", bounce: 0.3 }} className="text-center mb-10 z-10">
        <div className="text-slate-400 font-bold tracking-widest uppercase text-sm mb-3">Core Principles</div>
        <h2 className="text-5xl lg:text-6xl font-extrabold text-slate-900 leading-tight">
          Key Characteristics of Cloud
        </h2>
        <p className="text-xl text-slate-600 mt-4 max-w-3xl mx-auto">
          The defining traits that separate true cloud computing from traditional on-premise infrastructure.
        </p>
      </motion.div>

      {/* 3x2 Grid */}
      <motion.div variants={container} initial="hidden" animate="show" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full px-4 z-10">
        {characteristics.map((feat, i) => (
          <motion.div key={i} variants={item} 
            className={`relative bg-white/80 backdrop-blur-xl p-8 rounded-3xl border border-slate-100 shadow-[0_10px_30px_rgba(0,0,0,0.04)] border-t-4 ${feat.accent} flex flex-col h-full hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(0,0,0,0.08)] transition-all duration-300 overflow-hidden group`}>
            
            {/* Watermark Number in Background */}
            <div className="absolute -bottom-6 -right-2 text-9xl font-black text-slate-100/60 pointer-events-none select-none group-hover:scale-110 group-hover:-rotate-3 transition-transform duration-500">
              {feat.num}
            </div>

            {/* Premium Badge */}
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-bold text-lg mb-5 border border-white shadow-sm ${feat.badgeBg} ${feat.badgeText} relative z-10`}>
              {feat.num}
            </div>

            {/* Content */}
            <div className="relative z-10 flex-grow">
              <h3 className="text-2xl font-bold text-slate-800 mb-2">{feat.title}</h3>
              <p className="text-slate-600 leading-relaxed text-[1.05rem]">
                {feat.desc}
              </p>
            </div>

          </motion.div>
        ))}
      </motion.div>

    </div>
  );
}