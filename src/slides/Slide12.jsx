import React from 'react';
import { motion } from 'framer-motion';
import { ShieldAlert, ShieldCheck, AlertTriangle, Lock, WifiOff, Key, Fingerprint, Activity } from 'lucide-react';

export default function Slide12() {
  const containerVariants = {
    show: { transition: { staggerChildren: 0.15 } }
  };

  const columnVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.95 },
    show: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", stiffness: 100, damping: 15 } }
  };

  const challenges = [
    {
      icon: <AlertTriangle className="w-6 h-6 text-red-500" />,
      title: "Data Privacy & Compliance",
      desc: "Navigating complex global data laws like GDPR and ensuring sovereignty across different geographic regions."
    },
    {
      icon: <Lock className="w-6 h-6 text-red-500" />,
      title: "Vendor Lock-in",
      desc: "Heavy reliance on a single provider's proprietary tools, making future migration difficult and costly."
    },
    {
      icon: <WifiOff className="w-6 h-6 text-red-500" />,
      title: "Internet Dependency",
      desc: "Absolute dependence on internet reliability; network outages can immediately halt business operations."
    }
  ];

  const security = [
    {
      icon: <Key className="w-6 h-6 text-emerald-500" />,
      title: "End-to-End Encryption",
      desc: "Military-grade encryption protecting sensitive information both at rest in databases and in transit."
    },
    {
      icon: <Fingerprint className="w-6 h-6 text-emerald-500" />,
      title: "Identity & Access (IAM)",
      desc: "Zero-trust architecture enforcing strict role-based access controls and multi-factor authentication."
    },
    {
      icon: <Activity className="w-6 h-6 text-emerald-500" />,
      title: "Continuous Monitoring",
      desc: "Automated threat detection, anomaly tracking, and real-time logging of all infrastructure activity."
    }
  ];

  return (
    <div className="absolute w-[95%] max-w-7xl h-[85vh] flex flex-col justify-center items-center z-10">
      
      {/* Background Glowing Aura */}
      <div className="absolute w-[800px] h-[800px] bg-gradient-to-r from-red-400/5 via-neutral-100/5 to-emerald-500/5 rounded-full blur-[100px] pointer-events-none z-0"></div>

      {/* Header Section */}
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ type: "spring", bounce: 0.3 }} className="text-center mb-10 z-10 w-full relative">
        <div className="text-slate-400 font-bold tracking-widest uppercase text-xs mb-2">Risk Management</div>
        <h2 className="text-5xl lg:text-6xl font-extrabold text-slate-900 leading-tight">
          Challenges & Security
        </h2>
        <p className="text-xl text-slate-600 mt-4 max-w-4xl mx-auto">
          Navigating the inherent risks of cloud adoption and the enterprise-grade strategies used to mitigate them.
        </p>
      </motion.div>

      {/* Grid Container */}
      <motion.div variants={containerVariants} initial="hidden" animate="show" 
        className="w-full grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 px-4 z-10">
        
        {/* ============================== */}
        {/* Left Column: Challenges (Red)  */}
        {/* ============================== */}
        <motion.div variants={columnVariants} 
          className="relative bg-white/90 backdrop-blur-xl p-8 lg:p-10 rounded-[2.5rem] border border-red-100 shadow-[0_15px_35px_rgba(239,68,68,0.08)] border-t-8 border-t-red-500 hover:-translate-y-2 transition-transform duration-300">
          
          {/* Card Header */}
          <div className="flex items-center gap-5 mb-8 border-b border-slate-100 pb-6">
            <div className="bg-red-50 p-3.5 rounded-2xl border border-red-100 flex-shrink-0">
              <ShieldAlert className="w-10 h-10 text-red-500" />
            </div>
            <div>
              <h3 className="text-3xl font-bold text-slate-800">Key Challenges</h3>
              <span className="text-base font-bold text-red-500 uppercase tracking-widest">Risks & Limitations</span>
            </div>
          </div>

          {/* List Items */}
          <div className="flex flex-col gap-6">
            {challenges.map((item, idx) => (
              <div key={idx} className="flex gap-4">
                <div className="mt-1 flex-shrink-0 bg-red-50 p-2 rounded-xl border border-red-100">
                  {item.icon}
                </div>
                <div>
                  <h4 className="text-xl font-bold text-slate-800 mb-1">{item.title}</h4>
                  <p className="text-slate-600 text-base leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* ============================== */}
        {/* Right Column: Security (Green) */}
        {/* ============================== */}
        <motion.div variants={columnVariants} 
          className="relative bg-white/90 backdrop-blur-xl p-8 lg:p-10 rounded-[2.5rem] border border-emerald-100 shadow-[0_15px_35px_rgba(16,185,129,0.08)] border-t-8 border-t-emerald-500 hover:-translate-y-2 transition-transform duration-300">
          
          {/* Card Header */}
          <div className="flex items-center gap-5 mb-8 border-b border-slate-100 pb-6">
            <div className="bg-emerald-50 p-3.5 rounded-2xl border border-emerald-100 flex-shrink-0">
              <ShieldCheck className="w-10 h-10 text-emerald-500" />
            </div>
            <div>
              <h3 className="text-3xl font-bold text-slate-800">Security Measures</h3>
              <span className="text-base font-bold text-emerald-500 uppercase tracking-widest">Protection & Mitigation</span>
            </div>
          </div>

          {/* List Items */}
          <div className="flex flex-col gap-6">
            {security.map((item, idx) => (
              <div key={idx} className="flex gap-4">
                <div className="mt-1 flex-shrink-0 bg-emerald-50 p-2 rounded-xl border border-emerald-100">
                  {item.icon}
                </div>
                <div>
                  <h4 className="text-xl font-bold text-slate-800 mb-1">{item.title}</h4>
                  <p className="text-slate-600 text-base leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

      </motion.div>
    </div>
  );
}