import React from 'react';
import { Trophy, ArrowUp, ArrowDown, Minus } from 'lucide-react';
import { cn } from '@/lib/utils';

const leaders = [
  { rank: 1, name: 'Ghost_Protocol', score: '124,500', trend: 'up', avatar: 'https://picsum.photos/seed/user1/100/100' },
  { rank: 2, name: 'Neon_Samurai', score: '118,200', trend: 'down', avatar: 'https://picsum.photos/seed/user2/100/100' },
  { rank: 3, name: 'Cyber_Queen', score: '115,900', trend: 'up', avatar: 'https://picsum.photos/seed/user3/100/100' },
  { rank: 4, name: 'Void_Walker', score: '102,400', trend: 'none', avatar: 'https://picsum.photos/seed/user4/100/100' },
  { rank: 5, name: 'Pixel_Hunter', score: '98,100', trend: 'up', avatar: 'https://picsum.photos/seed/user5/100/100' },
];

export const Leaderboard = () => {
  return (
    <div className="glass-panel rounded-[2.5rem] p-8 space-y-8 h-full">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-secondary/20 flex items-center justify-center border border-secondary/30">
            <Trophy className="w-5 h-5 text-secondary neon-text-secondary" />
          </div>
          <h2 className="text-xl font-headline font-bold text-on-surface">Leaderboard</h2>
        </div>
        <button className="text-xs font-bold text-primary uppercase tracking-widest hover:underline transition-all">View All</button>
      </div>

      <div className="space-y-4">
        {leaders.map((leader) => (
          <div 
            key={leader.name} 
            className="flex items-center gap-4 p-4 rounded-2xl bg-surface-variant/20 hover:bg-surface-variant/40 transition-all border border-outline-variant/5 group cursor-pointer"
          >
            <div className={cn(
              "w-8 h-8 rounded-lg flex items-center justify-center font-headline font-bold text-sm",
              leader.rank === 1 ? "bg-primary text-on-primary neon-glow-primary" : "bg-surface-variant text-on-surface-variant"
            )}>
              {leader.rank}
            </div>
            
            <img 
              src={leader.avatar} 
              alt={leader.name} 
              className="w-10 h-10 rounded-full object-cover border-2 border-surface group-hover:border-primary transition-colors"
              referrerPolicy="no-referrer"
            />
            
            <div className="flex-1 min-w-0">
              <div className="text-sm font-bold truncate text-on-surface">{leader.name}</div>
              <div className="text-[10px] text-on-surface-variant font-bold uppercase tracking-tighter">{leader.score} XP</div>
            </div>

            <div className="flex items-center">
              {leader.trend === 'up' && <ArrowUp className="w-4 h-4 text-tertiary" />}
              {leader.trend === 'down' && <ArrowDown className="w-4 h-4 text-error" />}
              {leader.trend === 'none' && <Minus className="w-4 h-4 text-on-surface-variant" />}
            </div>
          </div>
        ))}
      </div>

      <div className="pt-4">
        <div className="p-6 rounded-3xl bg-gradient-to-br from-primary/20 to-secondary/20 border border-primary/20 space-y-4 relative overflow-hidden">
          <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-primary/20 rounded-full blur-3xl" />
          <div className="text-xs font-bold text-primary uppercase tracking-widest">Your Ranking</div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="text-2xl font-headline font-bold">#1,245</div>
              <div className="flex items-center gap-1 text-[10px] text-tertiary font-bold">
                <ArrowUp className="w-3 h-3" />
                +12
              </div>
            </div>
            <button className="px-4 py-2 rounded-xl bg-primary text-on-primary text-[10px] font-bold uppercase tracking-widest neon-glow-primary">
              Boost Rank
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
