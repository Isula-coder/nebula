import React from 'react';
import { Play, Info, Flame, Trophy, Users } from 'lucide-react';
import { motion } from 'motion/react';

export const Hero = () => {
  return (
    <section className="relative h-[500px] rounded-[2.5rem] overflow-hidden group">
      <img 
        src="https://picsum.photos/seed/cyberpunk/1920/1080" 
        alt="Hero Game" 
        className="absolute inset-0 w-full h-full object-cover scale-105 group-hover:scale-100 transition-transform duration-1000"
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/40 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-r from-surface via-surface/20 to-transparent" />

      <div className="absolute bottom-0 left-0 p-12 w-full flex items-end justify-between">
        <div className="max-w-2xl space-y-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-3 px-4 py-1.5 rounded-full bg-primary/20 backdrop-blur-md border border-primary/30 w-fit"
          >
            <Flame className="w-4 h-4 text-primary neon-text-secondary" />
            <span className="text-[10px] font-bold text-primary uppercase tracking-widest">Trending Now</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-7xl font-headline font-black tracking-tight leading-[0.9] text-on-surface"
          >
            CYBERPUNK <br />
            <span className="text-primary neon-text-secondary">OVERDRIVE</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-on-surface-variant text-lg max-w-lg leading-relaxed"
          >
            Experience the next generation of competitive tactical shooters. 
            Join the elite and dominate the neon-lit streets of Neo-Tokyo.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex items-center gap-4 pt-4"
          >
            <button className="px-8 py-4 rounded-2xl bg-primary text-on-primary font-bold flex items-center gap-3 neon-glow-primary hover:scale-105 active:scale-95 transition-all">
              <Play className="w-5 h-5 fill-current" />
              Play Now
            </button>
            <button className="px-8 py-4 rounded-2xl bg-surface-variant/40 backdrop-blur-md text-on-surface font-bold flex items-center gap-3 border border-outline-variant/20 hover:bg-surface-variant/60 transition-all">
              <Info className="w-5 h-5" />
              Game Details
            </button>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="flex flex-col gap-4"
        >
          <div className="glass-panel p-6 rounded-3xl space-y-4 min-w-[240px]">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Active Players</span>
              <div className="w-2 h-2 rounded-full bg-tertiary animate-pulse" />
            </div>
            <div className="text-3xl font-headline font-bold">124,502</div>
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map((i) => (
                <img 
                  key={i}
                  src={`https://picsum.photos/seed/user${i}/100/100`} 
                  alt="User" 
                  className="w-10 h-10 rounded-full border-2 border-surface-container-high object-cover"
                  referrerPolicy="no-referrer"
                />
              ))}
              <div className="w-10 h-10 rounded-full bg-surface-variant border-2 border-surface-container-high flex items-center justify-center text-[10px] font-bold text-on-surface-variant">
                +12k
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
