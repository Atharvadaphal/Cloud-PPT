import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

// Import all slides
import Slide1 from './slides/slide1';
import Slide2 from './slides/Slide2';
import Slide3 from './slides/Slide3';
import Slide4 from './slides/Slide4';
import Slide5 from './slides/Slide5';
import Slide6 from './slides/Slide6';
import Slide7 from './slides/Slide7';
import Slide8 from './slides/Slide8';
import Slide9 from './slides/Slide9';
import Slide10 from './slides/Slide10';
import Slide11 from './slides/Slide11';
import Slide12 from './slides/Slide12';
import Slide13 from './slides/Slide13';
import Slide14 from './slides/Slide14';
import Slide15 from './slides/Slide15';

const slides = [Slide1, Slide2, Slide3, Slide4, Slide5, Slide6, Slide7, Slide8, Slide9, Slide10, Slide11, Slide12, Slide13, Slide14, Slide15];

export default function App() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const paginate = (newDirection) => {
    const nextSlide = currentSlide + newDirection;
    if (nextSlide >= 0 && nextSlide < slides.length) {
      setCurrentSlide(nextSlide);
    }
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight' || e.key === ' ') paginate(1);
      if (e.key === 'ArrowLeft') paginate(-1);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentSlide]);

  const CurrentSlideComponent = slides[currentSlide];

  return (
    <div className="w-screen h-screen flex items-center justify-center overflow-hidden relative bg-[#f8fafc]">
      
      {/* 1. Visible Moving Grid */}
      <div className="animated-grid"></div>
      
      {/* 2. Floating Warm & Cool Blobs */}
      <motion.div 
        animate={{ x: [0, 100, 0], y: [0, -100, 0] }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        className="absolute w-[600px] h-[600px] bg-orange-400/30 rounded-full blur-[120px] top-[-10%] left-[-10%] z-0"
      />
      <motion.div 
        animate={{ x: [0, -100, 0], y: [0, 100, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute w-[700px] h-[700px] bg-blue-500/20 rounded-full blur-[120px] bottom-[-20%] right-[-10%] z-0"
      />
      <motion.div 
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute w-[500px] h-[500px] bg-rose-400/20 rounded-full blur-[120px] top-[30%] left-[30%] z-0 mix-blend-multiply"
      />

      {/* 3. Warm Gradient Progress Bar */}
      <div className="absolute top-0 left-0 h-2 bg-gradient-to-r from-orange-500 via-rose-500 to-blue-600 transition-all duration-500 z-50" 
           style={{ width: `${(currentSlide / (slides.length - 1)) * 100}%` }}></div>

      {/* 4. Slide Content */}
      <AnimatePresence mode="wait">
        <CurrentSlideComponent key={currentSlide} />
      </AnimatePresence>
    </div>
  );
}