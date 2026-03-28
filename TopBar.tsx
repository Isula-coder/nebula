import React from 'react';
import { Search, Bell, ShoppingCart, Menu, Zap } from 'lucide-react';

export const TopBar = () => {
  return (
    <header className="h-20 glass-panel border-b border-outline-variant/10 flex items-center justify-between px-10 sticky top-0 z-50">
      <div className="flex-1 max-w-2xl relative group">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-on-surface-variant group-focus-within:text-primary transition-colors" />
        <input 
          type="text" 
          placeholder="Search for games, players, tournaments..." 
          className="w-full h-12 bg-surface-variant/30 rounded-2xl pl-12 pr-6 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary/30 focus:bg-surface-variant/50 transition-all border border-outline-variant/10"
        />
      </div>

      <div className="flex items-center gap-6 ml-10">
        <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-surface-variant/30 border border-outline-variant/10">
          <Zap className="w-4 h-4 text-secondary neon-text-secondary" />
          <span className="text-sm font-bold text-secondary">2,450</span>
          <span className="text-[10px] text-on-surface-variant font-bold uppercase tracking-tighter">Credits</span>
        </div>

        <div className="flex items-center gap-4">
          <button className="relative p-3 rounded-xl bg-surface-variant/30 hover:bg-surface-variant/50 transition-all border border-outline-variant/10 group">
            <Bell className="w-5 h-5 text-on-surface-variant group-hover:text-on-surface" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full neon-glow-primary border-2 border-surface" />
          </button>
          <button className="p-3 rounded-xl bg-surface-variant/30 hover:bg-surface-variant/50 transition-all border border-outline-variant/10 group">
            <ShoppingCart className="w-5 h-5 text-on-surface-variant group-hover:text-on-surface" />
          </button>
        </div>

        <button className="px-6 py-3 rounded-xl bg-primary text-on-primary font-bold text-sm neon-glow-primary hover:scale-105 active:scale-95 transition-all">
          Go Premium
        </button>
      </div>
    </header>
  );
};
