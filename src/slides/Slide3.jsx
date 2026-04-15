import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Monitor, Server, Cloud, ChevronRight } from 'lucide-react';

export default function Slide3() {
  const container = {
    show: { transition: { staggerChildren: 0.15 } }
  };

  // Sleek, horizontal left-to-right glide (No scaling, no vertical popping)
  const cardItem = {
    hidden: { opacity: 0, x: -60 },
    show: { opacity: 1, x: 0, transition: { type: "spring", stiffness: 120, damping: 14 } }
  };

  // Arrows glide in right after the cards
  const arrowItem = {
    hidden: { opacity: 0, x: -30 },
    show: { opacity: 1, x: 0, transition: { type: "spring", stiffness: 150, damping: 15 } }
  };

  const eras = [
    { 
      title: "Mainframe Era", 
      time: "1950s - 1970s",
      desc: "Massive, room-sized central computers shared by entire organizations.", 
      icon: <Cpu className="w-10 h-10 text-slate-500" />,
      color: "border-slate-200",
      bg: "bg-slate-50",
      text: "text-slate-800"
    },
    { 
      title: "Personal Computing", 
      time: "1980s - 1990s",
      desc: "Decentralized, localized computing power directly on user desks.", 
      icon: <Monitor className="w-10 h-10 text-orange-500" />,
      color: "border-orange-200",
      bg: "bg-orange-50",
      text: "text-orange-700"
    },
    { 
      title: "Data Centers", 
      time: "2000s",
      desc: "Companies building large, highly specialized localized server farms.", 
      icon: <Server className="w-10 h-10 text-purple-500" />,
      color: "border-purple-200",
      bg: "bg-purple-50",
      text: "text-purple-700"
    },
    { 
      title: "Cloud Computing", 
      time: "Present & Future",
      desc: "Global, infinite virtualized resources accessed instantly via the internet.", 
      icon: <Cloud className="w-12 h-12 text-blue-500 mb-1" />,
      color: "border-blue-400 shadow-[0_0_40px_rgba(59,130,246,0.3)] ring-4 ring-blue-500/20", 
      bg: "bg-blue-50",
      text: "text-blue-700",
      highlight: true
    }
  ];

  return (
    <div className="absolute w-[95%] max-w-7xl h-[85vh] flex flex-col justify-center items-center z-10">
      
      {/* Header Section */}
      <motion.div initial={{ opacity: 0, y: -30 }} animate={{ opacity: 1, y: 0 }} transition={{ type: "spring", bounce: 0.3 }} className="text-center mb-16 z-10 w-full">
        <div className="text-slate-400 font-bold tracking-widest uppercase text-xs mb-2">Historical Context</div>
        <h2 className="text-5xl lg:text-6xl font-extrabold text-slate-900 leading-tight">
          Evolution of Computing
        </h2>
        <p className="text-xl text-slate-600 mt-4 max-w-3xl mx-auto">
          From completely centralized systems to globally accessible virtual cloud platforms.
        </p>
      </motion.div>

      {/* Timeline Container */}
      <motion.div variants={container} initial="hidden" animate="show" className="w-full flex flex-col lg:flex-row items-center justify-center gap-4 lg:gap-2 px-2 z-10">
        
        {eras.map((era, i) => (
          <React.Fragment key={i}>
            
            {/* The Timeline Card */}
            <motion.div variants={cardItem} 
              className={`relative bg-white/90 backdrop-blur-xl p-6 lg:p-8 rounded-[2rem] border ${era.color} flex-1 flex flex-col items-center text-center hover:-translate-y-2 transition-transform duration-300 min-h-[300px] w-full max-w-[300px]`}>
              
              {/* Time Badge */}
              <div className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-6 border ${era.bg} ${era.color} ${era.text}`}>
                {era.time}
              </div>

              {/* Icon Container */}
              <div className={`p-4 rounded-2xl mb-5 ${era.bg} ${era.highlight ? 'animate-pulse' : ''}`}>
                {era.icon}
              </div>

              <h3 className={`text-2xl font-bold mb-3 ${era.highlight ? 'text-blue-600' : 'text-slate-800'}`}>
                {era.title}
              </h3>
              
              <p className="text-slate-600 text-[1.05rem] leading-relaxed">
                {era.desc}
              </p>

            </motion.div>

            {/* Connecting Arrow */}
            {i !== eras.length - 1 && (
              <motion.div variants={arrowItem} className="hidden lg:flex items-center justify-center flex-shrink-0 mx-2">
                <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center border border-slate-200 shadow-inner">
                    <ChevronRight className="w-6 h-6 text-slate-400" />
                </div>
              </motion.div>
            )}

          </React.Fragment>
        ))}

      </motion.div>
    </div>
  );
}