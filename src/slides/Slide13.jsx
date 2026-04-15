import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Network, Brain, Layers } from 'lucide-react';

export default function FutureSlide() {
  const container = {
    show: { transition: { staggerChildren: 0.15 } }
  };

  const item = {
    hidden: { opacity: 0, y: 40, scale: 0.95 },
    show: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", stiffness: 100, damping: 15 } }
  };

  const trends = [
    {
      title: "Serverless Computing",
      desc: "Developers focus purely on code execution while providers dynamically allocate and manage all underlying infrastructure automatically.",
      icon: Zap,
      accent: "border-t-rose-500",
      bg: "bg-rose-50",
      iconColor: "text-rose-500",
      shadow: "shadow-[0_15px_35px_rgba(244,63,94,0.08)]",
      watermarkColor: "text-rose-100/50"
    },
    {
      title: "Edge Computing",
      desc: "Decentralizing data processing by moving it physically closer to the end-user, drastically reducing latency and bandwidth usage.",
      icon: Network,
      accent: "border-t-amber-500",
      bg: "bg-amber-50",
      iconColor: "text-amber-500",
      shadow: "shadow-[0_15px_35px_rgba(245,158,11,0.08)]",
      watermarkColor: "text-amber-100/50"
    },
    {
      title: "AI-Powered Cloud",
      desc: "Native integration of Machine Learning models, allowing enterprise applications to leverage AI without building custom infrastructure.",
      icon: Brain,
      accent: "border-t-blue-500",
      bg: "bg-blue-50",
      iconColor: "text-blue-500",
      shadow: "shadow-[0_15px_35px_rgba(59,130,246,0.08)]",
      watermarkColor: "text-blue-100/50"
    },
    {
      title: "Multi-Cloud Strategies",
      desc: "Distributing workloads across AWS, Azure, and GCP simultaneously to prevent vendor lock-in and ensure 99.999% uptime.",
      icon: Layers,
      accent: "border-t-purple-500",
      bg: "bg-purple-50",
      iconColor: "text-purple-500",
      shadow: "shadow-[0_15px_35px_rgba(168,85,247,0.08)]",
      watermarkColor: "text-purple-100/50"
    }
  ];

  return (
    <div className="absolute w-[95%] max-w-7xl h-[85vh] flex flex-col justify-center items-center z-10">
      
      {/* Background Ambient Glows */}
      <div className="absolute top-[10%] left-[15%] w-96 h-96 bg-blue-400/10 rounded-full blur-[100px] pointer-events-none z-0"></div>
      <div className="absolute bottom-[10%] right-[15%] w-96 h-96 bg-purple-500/10 rounded-full blur-[100px] pointer-events-none z-0"></div>

      {/* Header Section */}
      <motion.div initial={{ opacity: 0, y: -30 }} animate={{ opacity: 1, y: 0 }} transition={{ type: "spring", bounce: 0.3 }} className="text-center mb-12 z-10 w-full relative">
        <div className="text-slate-400 font-bold tracking-widest uppercase text-xs mb-3">Looking Ahead</div>
        <h2 className="text-5xl lg:text-6xl font-extrabold text-slate-900 leading-tight">
          Future of Cloud Computing
        </h2>
        <p className="text-xl text-slate-600 mt-4 max-w-3xl mx-auto">
          The next generation of infrastructure is shifting towards decentralized, intelligent, and highly automated architectures.
        </p>
      </motion.div>

      {/* 2x2 Grid container */}
      <motion.div variants={container} initial="hidden" animate="show" className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full px-4 z-10 max-w-6xl">
        
        {trends.map((trend, i) => {
          const Icon = trend.icon;
          return (
            <motion.div key={i} variants={item} 
              className={`relative bg-white/90 backdrop-blur-xl p-8 lg:p-10 rounded-[2rem] border border-slate-100 ${trend.shadow} border-t-8 ${trend.accent} flex flex-col h-full hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(0,0,0,0.12)] transition-all duration-300 overflow-hidden group`}>
              
              {/* Massive Watermark Icon in Background */}
              <div className="absolute -bottom-10 -right-10 pointer-events-none select-none group-hover:scale-110 group-hover:-rotate-6 transition-transform duration-500 z-0">
                <Icon className={`w-56 h-56 ${trend.watermarkColor}`} />
              </div>

              {/* Foreground Content */}
              <div className="relative z-10">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 border border-white shadow-sm ${trend.bg}`}>
                  <Icon className={`w-7 h-7 ${trend.iconColor}`} />
                </div>
                
                <h3 className="text-3xl font-bold text-slate-800 mb-3">{trend.title}</h3>
                <p className="text-slate-600 leading-relaxed text-[1.1rem]">
                  {trend.desc}
                </p>
              </div>

            </motion.div>
          );
        })}

      </motion.div>

    </div>
  );
}