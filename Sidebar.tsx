import React from 'react';
import { Home, Compass, Trophy, Users, Settings, LogOut, Gamepad2, Zap, Flame, Star } from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  { icon: Home, label: 'Home', active: true },
  { icon: Compass, label: 'Explore', active: false },
  { icon: Trophy, label: 'Tournaments', active: false },
  { icon: Users, label: 'Community', active: false },
  { icon: Star, label: 'Favorites', active: false },
];

const categories = [
  { label: 'Action', count: 124 },
  { label: 'RPG', count: 86 },
  { label: 'Strategy', count: 42 },
  { label: 'Shooter', count: 95 },
];

export const Sidebar = () => {
  return (
    <aside className="w-64 h-screen glass-panel border-r border-outline-variant/10 flex flex-col sticky top-0">
      <div className="p-6 flex items-center gap-3">
        <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center neon-glow-primary">
          <Zap className="text-on-primary w-6 h-6" />
        </div>
        <span className="font-headline text-xl font-bold tracking-tight text-primary">NEBULA</span>
      </div>

      <nav className="flex-1 px-4 py-6 space-y-2">
        <div className="text-xs font-bold text-on-surface-variant uppercase tracking-widest px-4 mb-4">Menu</div>
        {navItems.map((item) => (
          <a
            key={item.label}
            href="#"
            className={cn(
              "flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-300 group",
              item.active 
                ? "bg-primary/10 text-primary" 
                : "text-on-surface-variant hover:bg-surface-variant/50 hover:text-on-surface"
            )}
          >
            <item.icon className={cn("w-5 h-5", item.active ? "text-primary" : "group-hover:text-primary")} />
            <span className="font-medium">{item.label}</span>
            {item.active && <div className="ml-auto w-1.5 h-1.5 rounded-full bg-primary neon-glow-primary" />}
          </a>
        ))}

        <div className="pt-8">
          <div className="text-xs font-bold text-on-surface-variant uppercase tracking-widest px-4 mb-4">Categories</div>
          {categories.map((cat) => (
            <a
              key={cat.label}
              href="#"
              className="flex items-center justify-between px-4 py-2 rounded-xl text-on-surface-variant hover:text-on-surface hover:bg-surface-variant/30 transition-all"
            >
              <span className="text-sm font-medium">{cat.label}</span>
              <span className="text-[10px] bg-surface-variant px-2 py-0.5 rounded-full">{cat.count}</span>
            </a>
          ))}
        </div>
      </nav>

      <div className="p-6 border-t border-outline-variant/10 space-y-4">
        <div className="flex items-center gap-3 p-3 rounded-2xl bg-surface-variant/30">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary p-0.5">
            <img 
              src="https://picsum.photos/seed/gamer/100/100" 
              alt="Avatar" 
              className="w-full h-full rounded-full object-cover border-2 border-surface"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-sm font-bold truncate">Alex Vance</div>
            <div className="text-[10px] text-secondary font-bold uppercase tracking-tighter neon-text-secondary">Pro Member</div>
          </div>
          <Settings className="w-4 h-4 text-on-surface-variant cursor-pointer hover:text-on-surface" />
        </div>
        <button className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-error hover:bg-error/10 transition-all font-bold text-sm">
          <LogOut className="w-4 h-4" />
          Logout
        </button>
      </div>
    </aside>
  );
};
