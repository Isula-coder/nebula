import React from 'react';
import { Star, Users, Play } from 'lucide-react';

interface GameCardProps {
  title: string;
  category: string;
  rating: number;
  players: string;
  image: string;
}

export const GameCard = ({ title, category, rating, players, image }: GameCardProps) => {
  return (
    <div className="group relative glass-panel rounded-3xl overflow-hidden hover:scale-[1.02] transition-all duration-500 cursor-pointer">
      <div className="aspect-[4/3] overflow-hidden relative">
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-surface-container-highest/90 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
        
        <div className="absolute top-4 right-4 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-surface/60 backdrop-blur-md border border-outline-variant/20">
          <Star className="w-3 h-3 text-primary fill-current neon-text-secondary" />
          <span className="text-[10px] font-bold">{rating}</span>
        </div>

        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
          <div className="w-14 h-14 rounded-full bg-primary flex items-center justify-center neon-glow-primary scale-50 group-hover:scale-100 transition-transform duration-500">
            <Play className="w-6 h-6 text-on-primary fill-current ml-1" />
          </div>
        </div>
      </div>

      <div className="p-5 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-bold text-primary uppercase tracking-widest">{category}</span>
          <div className="flex items-center gap-1.5 text-on-surface-variant">
            <Users className="w-3 h-3" />
            <span className="text-[10px] font-bold">{players}</span>
          </div>
        </div>
        <h3 className="text-lg font-headline font-bold text-on-surface truncate">{title}</h3>
      </div>
    </div>
  );
};
