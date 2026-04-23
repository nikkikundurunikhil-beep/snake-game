import React from 'react';
import MusicPlayer from './components/MusicPlayer';
import SnakeGame from './components/SnakeGame';

export default function App() {
  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans overflow-hidden flex flex-col relative">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,#1a202c_0%,#050505_100%)] pointer-events-none z-0"></div>
      
      <header className="h-16 flex items-center justify-between px-4 lg:px-8 bg-[#0a0a0a]/80 backdrop-blur-md border-b border-cyan-500/30 z-10 shrink-0">
        <div className="flex items-center gap-4">
          <div className="w-8 h-8 bg-cyan-500 shadow-[0_0_15px_rgba(6,182,212,0.6)] rounded-sm flex items-center justify-center">
            <div className="w-4 h-4 border-2 border-black"></div>
          </div>
          <h1 className="text-lg sm:text-xl font-bold tracking-widest text-cyan-400 italic uppercase">Neon Pulse // v1.2</h1>
        </div>
      </header>
      
      <main className="flex-1 flex flex-col lg:flex-row gap-4 p-4 z-10 overflow-auto w-full max-w-[1400px] mx-auto min-h-0">
        
        {/* Left Sidebar */}
        <aside className="w-full lg:w-72 flex flex-col gap-4 shrink-0 hidden lg:flex h-full">
          {/* System Log */}
          <div className="flex-1 bg-[#0f1115] border border-white/5 rounded-lg p-4 shadow-inner overflow-hidden flex flex-col">
            <h2 className="text-[10px] uppercase tracking-widest text-white/40 mb-4 font-bold shrink-0">System // Log</h2>
            <div className="space-y-2 overflow-y-auto flex-1 h-full pr-2">
              <div className="flex items-center gap-3 p-2 bg-cyan-500/10 border-l-2 border-cyan-500">
                <div className="overflow-hidden">
                  <p className="text-sm font-semibold truncate text-cyan-400">Booting neural link...</p>
                  <p className="text-[10px] text-white/40 uppercase font-mono tracking-tight">[init] 0.00s</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-2 hover:bg-white/5 transition-colors">
                <div className="overflow-hidden">
                  <p className="text-sm font-semibold truncate text-white/80">Synthwave module loaded.</p>
                  <p className="text-[10px] text-white/40 uppercase font-mono tracking-tight">[core] 0.14s</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-2 hover:bg-white/5 transition-colors">
                <div className="overflow-hidden">
                  <p className="text-sm font-semibold truncate text-white/80">Grid coordinates mapped.</p>
                  <p className="text-[10px] text-white/40 uppercase font-mono tracking-tight">[game] 0.42s</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-2 hover:bg-white/5 transition-colors">
                <div className="overflow-hidden">
                  <p className="text-sm font-semibold truncate text-white/80">Ready for execution.</p>
                  <p className="text-[10px] text-white/40 uppercase font-mono tracking-tight">[status] 0.99s</p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Neural Activity Visualizer */}
          <div className="h-40 bg-[#0f1115] border border-white/5 rounded-lg p-4 flex flex-col justify-between shrink-0">
            <h2 className="text-[10px] uppercase tracking-widest text-white/40 font-bold">Neural Activity</h2>
            <div className="flex items-end gap-1 h-20">
              <div className="flex-1 bg-cyan-500/40 h-[20%] animate-pulse"></div>
              <div className="flex-1 bg-cyan-500 h-[60%]"></div>
              <div className="flex-1 bg-cyan-500/60 h-[40%]"></div>
              <div className="flex-1 bg-cyan-500 h-[90%] animate-pulse delay-75"></div>
              <div className="flex-1 bg-cyan-500/80 h-[70%]"></div>
              <div className="flex-1 bg-cyan-500/50 h-[30%] animate-pulse"></div>
              <div className="flex-1 bg-cyan-500 h-[50%]"></div>
              <div className="flex-1 bg-cyan-500/70 h-[85%] animate-pulse delay-150"></div>
            </div>
          </div>
        </aside>
        
        {/* Game Area */}
        <div className="flex-1 flex flex-col items-center justify-center min-w-0">
          <SnakeGame />
        </div>
      </main>

      {/* Footer controls */}
      <MusicPlayer />
    </div>
  );
}
