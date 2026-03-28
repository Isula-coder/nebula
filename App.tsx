import React from 'react';
import { Sidebar } from './components/Sidebar';
import { TopBar } from './components/TopBar';
import { Hero } from './components/Hero';
import { GameCard } from './components/GameCard';
import { Leaderboard } from './components/Leaderboard';
import { Flame, Trophy, Users, Star, Compass, Zap } from 'lucide-react';
import { motion } from 'motion/react';

const featuredGames = [
  { title: 'Cyberpunk Overdrive', category: 'Action', rating: 4.9, players: '124k', image: 'https://picsum.photos/seed/cyberpunk/800/600' },
  { title: 'Neon Samurai', category: 'RPG', rating: 4.8, players: '86k', image: 'https://picsum.photos/seed/samurai/800/600' },
  { title: 'Void Walker', category: 'Strategy', rating: 4.7, players: '42k', image: 'https://picsum.photos/seed/void/800/600' },
  { title: 'Pixel Hunter', category: 'Shooter', rating: 4.6, players: '95k', image: 'https://picsum.photos/seed/pixel/800/600' },
];

const trendingTournaments = [
  { title: 'Nebula Masters 2026', prize: '$50,000', date: 'March 30', image: 'https://picsum.photos/seed/nebula/800/600' },
  { title: 'Cyber Series Pro', prize: '$25,000', date: 'April 05', image: 'https://picsum.photos/seed/cyber/800/600' },
];

export default function App() {
  return (
    <div className="flex min-h-screen cosmic-bg selection:bg-primary selection:text-on-primary">
      <Sidebar />
      
      <main className="flex-1 flex flex-col min-w-0">
        <TopBar />
        
        <div className="flex-1 p-10 space-y-12 overflow-y-auto">
          <Hero />

          <div className="grid grid-cols-12 gap-10">
            <div className="col-span-8 space-y-12">
              <section className="space-y-8">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-primary/20 flex items-center justify-center border border-primary/30">
                      <Flame className="w-6 h-6 text-primary neon-text-secondary" />
                    </div>
                    <div>
                      <h2 className="text-3xl font-headline font-black tracking-tight text-on-surface">POPULAR GAMES</h2>
                      <p className="text-sm text-on-surface-variant font-medium">Handpicked titles trending this week</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button className="p-3 rounded-xl bg-surface-variant/30 border border-outline-variant/10 hover:bg-surface-variant/50 transition-all">
                      <Compass className="w-5 h-5" />
                    </button>
                    <button className="px-6 py-3 rounded-xl bg-surface-variant/30 border border-outline-variant/10 hover:bg-surface-variant/50 transition-all font-bold text-sm">
                      View All
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-8">
                  {featuredGames.map((game, index) => (
                    <motion.div
                      key={game.title}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <GameCard {...game} />
                    </motion.div>
                  ))}
                </div>
              </section>

              <section className="space-y-8">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-secondary/20 flex items-center justify-center border border-secondary/30">
                      <Trophy className="w-6 h-6 text-secondary neon-text-secondary" />
                    </div>
                    <div>
                      <h2 className="text-3xl font-headline font-black tracking-tight text-on-surface">TOURNAMENTS</h2>
                      <p className="text-sm text-on-surface-variant font-medium">Compete with the best and win big</p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-8">
                  {trendingTournaments.map((tournament, index) => (
                    <div key={tournament.title} className="group relative h-64 rounded-[2.5rem] overflow-hidden glass-panel border border-outline-variant/10 cursor-pointer">
                      <img 
                        src={tournament.image} 
                        alt={tournament.title} 
                        className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/40 to-transparent" />
                      
                      <div className="absolute bottom-0 left-0 p-8 w-full flex items-end justify-between">
                        <div className="space-y-2">
                          <div className="text-[10px] font-bold text-secondary uppercase tracking-widest neon-text-secondary">{tournament.date}</div>
                          <h3 className="text-xl font-headline font-bold text-on-surface">{tournament.title}</h3>
                          <div className="text-sm font-bold text-on-surface-variant">Prize Pool: <span className="text-primary">{tournament.prize}</span></div>
                        </div>
                        <button className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center neon-glow-primary group-hover:scale-110 transition-all">
                          <Zap className="w-5 h-5 text-on-primary fill-current" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            <div className="col-span-4 space-y-10">
              <Leaderboard />
              
              <div className="glass-panel rounded-[2.5rem] p-8 space-y-6 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                <div className="flex items-center gap-3">
                  <Users className="w-5 h-5 text-secondary neon-text-secondary" />
                  <h2 className="text-xl font-headline font-bold text-on-surface">Community</h2>
                </div>
                
                <div className="space-y-4">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="flex items-center gap-4 p-3 rounded-2xl hover:bg-surface-variant/20 transition-all cursor-pointer group">
                      <div className="relative">
                        <img 
                          src={`https://picsum.photos/seed/comm${i}/100/100`} 
                          alt="User" 
                          className="w-12 h-12 rounded-full object-cover border-2 border-surface group-hover:border-secondary transition-colors"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-tertiary border-2 border-surface" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-bold truncate">User_{i}452</div>
                        <div className="text-[10px] text-on-surface-variant font-medium">Playing Cyberpunk Overdrive</div>
                      </div>
                    </div>
                  ))}
                </div>
                
                <button className="w-full py-4 rounded-2xl bg-surface-variant/30 border border-outline-variant/10 text-on-surface font-bold text-sm hover:bg-surface-variant/50 transition-all">
                  Join Discord
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
