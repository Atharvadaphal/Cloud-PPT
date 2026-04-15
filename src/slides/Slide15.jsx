import React from 'react';
import { motion } from 'framer-motion';

export default function Slide15() {
  return (
    <div className="absolute w-full h-[85vh] flex flex-col justify-center items-center z-10 text-center overflow-hidden">
      
      

      {/* 2. Subtle center glow to anchor the text */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-slate-200/30 rounded-full blur-[120px] pointer-events-none -z-10"></div>

      {/* 3. The Big Finish */}
      <motion.div 
        initial={{ scale: 0.95, opacity: 0 }} 
        animate={{ scale: 1, opacity: 1 }} 
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="flex flex-col items-center"
      >
        <h1 className="poppins-black text-8xl md:text-[10rem] lg:text-[12rem] tracking-tighter leading-none shine-final-white drop-shadow-sm">
          THANK YOU
        </h1>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 1 }}
          className="mt-8 flex items-center gap-6"
        >
          <div className="h-px w-12 bg-slate-300"></div>
          <p className="text-2xl md:text-4xl text-slate-500 font-medium tracking-tight italic">
            Any Questions?
          </p>
          <div className="h-px w-12 bg-slate-300"></div>
        </motion.div>
      </motion.div>

    </div>
  );
}