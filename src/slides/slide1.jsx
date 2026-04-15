import React from 'react';
import { motion } from 'framer-motion';

export default function Slide1() {
  return (
    <div className="absolute w-[95%] max-w-7xl h-[85vh] flex flex-col justify-center items-center z-10 overflow-hidden">
      
      {/* Import Poppins Font */}
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@700;800;900&display=swap');
          .poppins-title { font-family: 'Poppins', sans-serif; }
        `}
      </style>

      {/* Subtle background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[300px] bg-white/80 blur-[80px] pointer-events-none -z-10"></div>

      {/* Main Content Centerpiece */}
      <div className="relative z-20 text-center flex flex-col items-center w-full">
        
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, type: "spring", bounce: 0.4 }}
          className="poppins-title text-7xl md:text-[8rem] lg:text-[10rem] font-black tracking-tight text-slate-950 leading-[0.9] mb-8 drop-shadow-sm"
        >
          CLOUD<br />COMPUTING
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 1 }}
          className="text-xl md:text-2xl text-slate-500 font-medium tracking-wide"
        >
          Your all-in-one architecture for <span className="font-bold text-blue-600">scale</span>, <span className="font-bold text-purple-600">speed</span>, and <span className="font-bold text-emerald-600">security</span>.
        </motion.p>
        
      </div>

    </div>
  );
}