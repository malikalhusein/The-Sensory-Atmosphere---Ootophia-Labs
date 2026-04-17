import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CoffeeEntry, GeneratedVisual } from '../types';
import { Sparkles } from 'lucide-react';

interface Props {
  visual: GeneratedVisual | null;
  entry: CoffeeEntry | null;
  loading: boolean;
}

export const CoffeeDisplay: React.FC<Props> = ({ visual, entry, loading }) => {
  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center">
      <AnimatePresence mode="wait">
        {loading ? (
          <motion.div
            key="loader"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center gap-6"
          >
            <div className="relative w-48 h-48">
              <div className="absolute inset-0 border-4 border-accent-gold/10 rounded-full"></div>
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 border-4 border-transparent border-t-accent-orange rounded-full"
              ></motion.div>
              <div className="absolute inset-0 flex items-center justify-center">
                <Sparkles className="text-accent-orange animate-pulse" size={40} />
              </div>
            </div>
            <p className="text-text-dim/60 font-serif italic text-xl animate-pulse text-center px-8">
              Merakit simulasi visual {entry?.name || 'kopi'}...
            </p>
          </motion.div>
        ) : visual ? (
          <motion.div
            key="visual"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-2xl h-full flex items-center justify-center relative"
          >
            {/* The Cinematic Stage - Fixed Aspect Ratio to match generation (3:4) */}
            <div className="relative w-full aspect-[3/4] rounded-[40px] bg-black overflow-hidden shadow-[0_40px_100px_rgba(0,0,0,0.8)] border border-white/5 ring-1 ring-white/10">
              
              {/* Generative Elements behind the image */}
              <div className="absolute inset-0 z-0">
                <div className="topo-lines absolute inset-0"></div>
                
                {/* Flavor Orbs */}
                <motion.div 
                  animate={{ 
                    x: [0, 50, -30, 0],
                    y: [0, -40, 60, 0],
                  }}
                  transition={{ duration: 20, repeat: Infinity }}
                  className="flavor-orb bg-accent-orange w-96 h-96 top-[-100px] right-[-100px]" 
                />
              </div>

              {/* Main Illustration Area */}
              <div className="relative w-full h-full z-10 p-2 md:p-3">
                 <div className="relative w-full h-full rounded-[32px] overflow-hidden group">
                    <img
                      src={visual.imageUrl}
                      alt="Main Visual"
                      className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    
                    {/* Subtle Overlay to ground the subject */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60"></div>
                 </div>
              </div>
            </div>
          </motion.div>
        ) : (
          <div className="flex flex-col items-center gap-6 text-text-dim/20">
            <div className="w-48 h-48 border border-white/10 rounded-full flex items-center justify-center relative overflow-hidden">
               <div className="topo-lines absolute inset-0"></div>
               <Sparkles size={48} className="opacity-50" />
            </div>
            <p className="font-serif italic text-xl tracking-wide">Ready for input</p>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
