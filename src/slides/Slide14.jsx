import React from 'react';
import { motion } from 'framer-motion';
import { Play, CreditCard, Stethoscope, ShoppingCart } from 'lucide-react';

export default function Slide14() {
  const container = {
    show: { transition: { staggerChildren: 0.2 } }
  };

  const item = {
    hidden: { opacity: 0, scale: 0.9, y: 20 },
    show: { opacity: 1, scale: 1, y: 0, transition: { type: "spring", stiffness: 100 } }
  };

  const cases = [
    {
      company: "Entertainment",
      example: "Netflix",
      desc: "Uses AWS for rapid elasticity—scaling thousands of servers in minutes to handle global premieres.",
      icon: <Play className="w-8 h-8 text-rose-500" />,
      bg: "border-t-rose-500"
    },
    {
      company: "FinTech",
      example: "Stripe / PayPal",
      desc: "Leverages cloud databases for real-time, encrypted transaction processing and global fraud detection.",
      icon: <CreditCard className="w-8 h-8 text-blue-500" />,
      bg: "border-t-blue-500"
    },
    {
      company: "Healthcare",
      example: "Moderna",
      desc: "Utilized cloud computing to accelerate vaccine research by running massive genomic simulations.",
      icon: <Stethoscope className="w-8 h-8 text-emerald-500" />,
      bg: "border-t-emerald-500"
    }
  ];

  return (
    <div className="absolute w-[95%] max-w-7xl h-[85vh] flex flex-col justify-center items-center z-10">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
        <h2 className="text-6xl font-black text-slate-900 poppins-title">Cloud in Action</h2>
        <p className="text-xl text-slate-600 mt-4">How industry leaders leverage cloud architecture for global scale.</p>
      </motion.div>

      <motion.div variants={container} initial="hidden" animate="show" className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full px-6">
        {cases.map((c, i) => (
          <motion.div key={i} variants={item} className={`bg-white/80 backdrop-blur-xl p-8 rounded-[2.5rem] border-t-8 ${c.bg} shadow-xl hover:-translate-y-2 transition-all`}>
            <div className="mb-6">{c.icon}</div>
            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-1">{c.company}</h3>
            <h4 className="text-3xl font-bold text-slate-800 mb-4">{c.example}</h4>
            <p className="text-slate-600 leading-relaxed text-lg">{c.desc}</p>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}