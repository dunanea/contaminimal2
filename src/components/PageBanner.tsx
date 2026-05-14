import React from 'react';
import { LucideIcon } from 'lucide-react';

interface PageBannerProps {
  title: string;
  subtitle: string;
  icon: LucideIcon;
}

export default function PageBanner({ title, subtitle, icon: Icon }: PageBannerProps) {
  return (
    <div className="bg-gradient-to-br from-indigo-800 to-indigo-950 rounded-2xl p-6 relative overflow-hidden shadow-xl shadow-indigo-900/10 mb-8 border border-white/10">
      <div className="relative z-10">
        <div className="flex items-center gap-4 mb-2">
          <div className="w-10 h-10 bg-white/10 backdrop-blur-md rounded-xl flex items-center justify-center border border-white/20 shadow-inner">
            <Icon size={20} className="text-white" />
          </div>
          <h1 className="text-xl md:text-2xl font-black tracking-tight text-white drop-shadow-sm">
            {title}
          </h1>
        </div>
        <p className="text-indigo-100/80 text-[13px] md:text-sm font-medium leading-relaxed max-w-2xl">
          {subtitle}
        </p>
      </div>
      
      {/* Refined background decorations */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-white/5 to-transparent pointer-events-none" />
      <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-indigo-500/20 rounded-full blur-[80px] pointer-events-none" />
      <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_80%_20%,rgba(255,255,255,0.05),transparent)] pointer-events-none" />
    </div>
  );
}
