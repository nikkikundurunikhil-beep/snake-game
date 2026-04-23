import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, VolumeX, Music } from 'lucide-react';

const TRACKS = [
  {
    id: 1,
    title: "Synthwave Alpha (AI Demo 1)",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
  },
  {
    id: 2,
    title: "Neon Grid Beta (AI Demo 2)",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3"
  },
  {
    id: 3,
    title: "Cybernetic Gamma (AI Demo 3)",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3"
  }
];

export default function MusicPlayer() {
  const [currentTrack, setCurrentTrack] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => console.log("Audio play failed:", e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrack]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  const togglePlay = () => setIsPlaying(!isPlaying);
  
  const skipForward = () => {
    setCurrentTrack((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  };
  
  const skipBack = () => {
    setCurrentTrack((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  };

  const handleEnded = () => {
    skipForward();
  };

  const currentSong = TRACKS[currentTrack];

  return (
    <footer className="w-full bg-[#0a0a0a] border-t border-white/10 flex flex-col md:flex-row items-center px-4 md:px-8 py-4 md:py-0 md:h-24 gap-4 md:gap-8 z-10 shrink-0">
       <div className="flex items-center gap-4 md:gap-6 w-full md:w-72 shrink-0">
         <div className="w-12 h-12 md:w-14 md:h-14 bg-gradient-to-br from-cyan-600 to-blue-900 rounded-lg shadow-lg border border-white/10 flex items-center justify-center shrink-0">
           <Music className="w-5 h-5 md:w-6 md:h-6 text-white/50" />
         </div>
         <div className="flex-1 min-w-0">
           <div className="text-sm font-bold truncate text-white">{currentSong.title}</div>
           <div className="text-[10px] md:text-xs text-white/40 uppercase tracking-widest mt-0.5 md:mt-1 truncate">AI Audio Gen // Core Playback</div>
         </div>
       </div>
       
       <div className="flex-1 flex flex-col items-center justify-center gap-2 w-full">
         <div className="flex items-center justify-center gap-6 md:gap-8">
           <button onClick={skipBack} className="text-white/40 hover:text-white transition-colors">
             <SkipBack className="w-5 h-5" fill="currentColor" />
           </button>
           <button onClick={togglePlay} className="w-10 h-10 md:w-12 md:h-12 rounded-full border-2 border-white flex items-center justify-center bg-white text-black hover:scale-105 active:scale-95 transition-all">
             {isPlaying ? <Pause className="w-5 h-5 fill-current"/> : <Play className="w-5 h-5 fill-current ml-1"/>}
           </button>
           <button onClick={skipForward} className="text-white/40 hover:text-white transition-colors">
             <SkipForward className="w-5 h-5" fill="currentColor" />
           </button>
         </div>
         <div className="w-full max-w-lg flex items-center gap-3">
           <span className="text-[10px] font-mono text-white/30 truncate">Audio Sync</span>
           <div className="flex-1 h-1 bg-white/10 rounded-full overflow-hidden relative">
             <div className={`h-full bg-cyan-500 shadow-[0_0_8px_rgba(6,182,212,0.8)] transition-all duration-300 ease-linear ${isPlaying ? 'w-[100%] animate-[pulse_2s_ease-in-out_infinite]' : 'w-0'}`}></div>
           </div>
           <span className="text-[10px] font-mono text-white/30 animate-pulse">{isPlaying ? 'LIVE' : 'IDLE'}</span>
         </div>
       </div>
       
       <div className="w-full md:w-72 flex justify-end items-center gap-4 text-white/40 shrink-0">
          <button onClick={() => setIsMuted(!isMuted)}>
            {isMuted ? <VolumeX className="w-4 h-4 md:w-5 md:h-5"/> : <Volume2 className="w-4 h-4 md:w-5 md:h-5"/>}
          </button>
          <div className="w-24 flex items-center group relative h-4">
             <input 
               type="range" 
               min="0" 
               max="1" 
               step="0.01" 
               value={isMuted ? 0 : volume} 
               onChange={(e) => setVolume(parseFloat(e.target.value))}
               className="absolute inset-0 w-full h-1 bg-white/10 rounded-full appearance-none cursor-pointer mt-1.5 focus:outline-none"
               style={{
                 background: `linear-gradient(to right, rgba(255,255,255,0.6) ${(isMuted ? 0 : volume) * 100}%, rgba(255,255,255,0.1) ${(isMuted ? 0 : volume) * 100}%)`
               }}
             />
          </div>
       </div>
       <audio ref={audioRef} src={currentSong.url} onEnded={handleEnded} />
    </footer>
  );
}
