import React, { useState, useEffect, useCallback, useRef } from 'react';

// Grid size settings
const GRID_COLS = 20;
const GRID_ROWS = 20;
const INITIAL_SNAKE = [
  { x: 10, y: 15 },
  { x: 10, y: 16 },
  { x: 10, y: 17 }
];
const INITIAL_DIRECTION = { x: 0, y: -1 }; // Moving up

const DIFFICULTY_SETTINGS = {
  Easy: { baseSpeed: 150, minSpeed: 50, speedStep: 10, scoreThreshold: 5 },
  Normal: { baseSpeed: 120, minSpeed: 40, speedStep: 15, scoreThreshold: 5 },
  Hard: { baseSpeed: 80, minSpeed: 25, speedStep: 20, scoreThreshold: 5 }
};
type Difficulty = keyof typeof DIFFICULTY_SETTINGS;

type Point = { x: number; y: number };

export default function SnakeGame() {
  const [difficulty, setDifficulty] = useState<Difficulty>('Easy');
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [direction, setDirection] = useState<Point>(INITIAL_DIRECTION);
  const [food, setFood] = useState<Point>({ x: 10, y: 5 });
  const [gameOver, setGameOver] = useState<boolean>(false);
  const [isStarted, setIsStarted] = useState<boolean>(false);
  const [score, setScore] = useState<number>(0);
  const [highScore, setHighScore] = useState<number>(0);
  
  // Ref to track direction in current tick to prevent rapid double-turns causing self-collision
  const currentDirectionRef = useRef(direction);

  const generateFood = useCallback((currentSnake: Point[]): Point => {
    let newFood: Point;
    let isOccupied = true;
    while (isOccupied) {
      newFood = {
        x: Math.floor(Math.random() * GRID_COLS),
        y: Math.floor(Math.random() * GRID_ROWS)
      };
      // eslint-disable-next-line no-loop-func
      isOccupied = currentSnake.some(segment => segment.x === newFood.x && segment.y === newFood.y);
    }
    return newFood!;
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    currentDirectionRef.current = INITIAL_DIRECTION;
    setFood(generateFood(INITIAL_SNAKE));
    setGameOver(false);
    setIsStarted(true);
    setScore(0);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Prevent default scrolling for arrow keys
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) {
        e.preventDefault();
      }

      if (gameOver) {
        if (e.key === 'Enter') resetGame();
        return;
      }

      if (!isStarted) {
        if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'w', 'W', 'a', 'A', 's', 'S', 'd', 'D'].includes(e.key)) {
          setIsStarted(true);
        }
      }

      switch (e.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
          if (currentDirectionRef.current.y !== 1) setDirection({ x: 0, y: -1 });
          break;
        case 'ArrowDown':
        case 's':
        case 'S':
          if (currentDirectionRef.current.y !== -1) setDirection({ x: 0, y: 1 });
          break;
        case 'ArrowLeft':
        case 'a':
        case 'A':
          if (currentDirectionRef.current.x !== 1) setDirection({ x: -1, y: 0 });
          break;
        case 'ArrowRight':
        case 'd':
        case 'D':
          if (currentDirectionRef.current.x !== -1) setDirection({ x: 1, y: 0 });
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown, { passive: false });
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [gameOver, isStarted]);

  useEffect(() => {
    if (!isStarted || gameOver) return;

    // Adjust speed slightly based on score and difficulty
    const settings = DIFFICULTY_SETTINGS[difficulty];
    const speed = Math.max(settings.minSpeed, settings.baseSpeed - Math.floor(score / settings.scoreThreshold) * settings.speedStep);

    const moveSnake = () => {
      currentDirectionRef.current = direction;
      
      setSnake(prevSnake => {
        const newHead = {
          x: prevSnake[0].x + direction.x,
          y: prevSnake[0].y + direction.y
        };

        // Check Wall Collision
        if (
          newHead.x < 0 || 
          newHead.x >= GRID_COLS || 
          newHead.y < 0 || 
          newHead.y >= GRID_ROWS
        ) {
          handleGameOver();
          return prevSnake;
        }

        // Check Self Collision
        if (prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
          handleGameOver();
          return prevSnake;
        }

        const newSnake = [newHead, ...prevSnake];

        // Check Food
        if (newHead.x === food.x && newHead.y === food.y) {
          setScore(s => s + 10);
          setFood(generateFood(newSnake));
          // Don't pop tail (so snake grows)
        } else {
          newSnake.pop(); // Remove tail
        }

        return newSnake;
      });
    };

    const intervalId = setInterval(moveSnake, speed);
    return () => clearInterval(intervalId);
  }, [direction, isStarted, gameOver, food, score, generateFood]);

  const handleGameOver = () => {
    setGameOver(true);
    setIsStarted(false);
    if (score > highScore) {
      setHighScore(score);
    }
  };

  return (
    <div className="flex flex-col items-center w-full max-w-[600px] mx-auto px-4 lg:px-0">
      
      <div className="w-full flex gap-8 md:gap-12 text-sm font-mono tracking-tighter justify-center mb-6 z-10">
        <div className="flex flex-col text-center">
          <span className="text-cyan-500/50 uppercase text-[10px]">Current Score</span>
          <span className="text-xl md:text-2xl text-cyan-400">{score.toString().padStart(6, '0')}</span>
        </div>
        <div className="flex flex-col text-center">
          <span className="text-pink-500/50 uppercase text-[10px]">High Score</span>
          <span className="text-xl md:text-2xl text-pink-400">{highScore.toString().padStart(6, '0')}</span>
        </div>
        <div className="flex flex-col text-center">
          <span className="text-yellow-500/50 uppercase text-[10px]">Level</span>
          <span className="text-xl md:text-2xl text-yellow-400 font-bold">{(Math.floor(score / 50) + 1).toString().padStart(2, '0')}</span>
        </div>
      </div>

      <div className="w-full aspect-square bg-black rounded-lg border-2 border-cyan-500/20 relative shadow-[0_0_50px_rgba(0,0,0,1)] flex items-center justify-center overflow-hidden shrink-0">
        
        {/* Specific grid background from theme */}
        <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: "linear-gradient(#333 1px, transparent 1px), linear-gradient(90deg, #333 1px, transparent 1px)", backgroundSize: `${100/GRID_COLS}% ${100/GRID_ROWS}%` }}></div>
        
        {/* Top-left status pill */}
        <div className="absolute top-2 md:top-4 left-2 md:left-4 flex gap-2 z-10 pointer-events-none">
          <span className="px-1.5 py-0.5 md:px-2 md:py-1 bg-cyan-500/20 border border-cyan-500/50 text-[8px] md:text-[10px] uppercase font-bold text-cyan-400 tracking-widest leading-none flex items-center">
             Status: {isStarted ? 'Active' : (gameOver ? 'Fail' : 'Idle')}
          </span>
          <span className="px-1.5 py-0.5 md:px-2 md:py-1 bg-slate-900 border border-white/10 text-[8px] md:text-[10px] uppercase font-bold text-white/50 tracking-widest leading-none hidden sm:flex items-center">
             Spd: {(150 / Math.max(DIFFICULTY_SETTINGS[difficulty].minSpeed, DIFFICULTY_SETTINGS[difficulty].baseSpeed - Math.floor(score / DIFFICULTY_SETTINGS[difficulty].scoreThreshold) * DIFFICULTY_SETTINGS[difficulty].speedStep)).toFixed(1)}x
          </span>
          <span className="px-1.5 py-0.5 md:px-2 md:py-1 bg-slate-900 border border-white/10 text-[8px] md:text-[10px] uppercase font-bold text-white/50 tracking-widest leading-none hidden sm:flex items-center gap-1">
             Mod: <span className="text-cyan-400">{difficulty}</span>
          </span>
        </div>

        {!isStarted && !gameOver && (
          <div className="absolute inset-0 flex items-center justify-center bg-[#050505]/80 z-20 backdrop-blur-sm pointer-events-auto">
            <div className="text-center border border-cyan-500/30 bg-[#0a0a0a]/90 px-8 py-6 rounded flex flex-col items-center shadow-[0_0_20px_rgba(6,182,212,0.15)]">
              <h2 className="text-cyan-400 text-sm font-mono mb-6 uppercase tracking-[0.3em]">Initialize Sequence</h2>
              
              <div className="flex gap-3 mb-8">
                {(['Easy', 'Normal', 'Hard'] as Difficulty[]).map(d => (
                  <button
                    key={d}
                    onClick={() => setDifficulty(d)}
                    className={`px-4 py-2 text-xs font-bold uppercase tracking-widest transition-all rounded-sm border ${
                      difficulty === d 
                        ? 'bg-cyan-500 text-black border-cyan-500 shadow-[0_0_10px_rgba(6,182,212,0.8)] scale-105' 
                        : 'bg-transparent text-white/60 border-white/20 hover:border-cyan-500/50 hover:text-white'
                    }`}
                  >
                    {d}
                  </button>
                ))}
              </div>

              <p className="text-cyan-400/60 text-[10px] uppercase tracking-widest font-mono animate-pulse">Awaiting directional command...</p>
            </div>
          </div>
        )}

        {gameOver && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/80 z-20 backdrop-blur-sm">
            <h2 className="text-pink-500 text-3xl md:text-4xl font-black mb-2 tracking-widest uppercase shadow-sm whitespace-nowrap" style={{ textShadow: "0 0 15px #ec4899" }}>
              SYSTEM HALTED
            </h2>
            <p className="text-white/50 font-mono text-xs md:text-sm mb-6 uppercase tracking-widest">Final Score: <span className="text-cyan-400">{score.toString().padStart(6, '0')}</span></p>
            <button 
              onClick={resetGame}
              className="px-6 py-3 bg-white text-black text-xs md:text-sm font-bold uppercase tracking-widest hover:scale-105 active:scale-95 transition-all rounded-sm border border-white/20"
            >
              Reboot System (Enter)
            </button>
          </div>
        )}

        {/* Food */}
        <div 
          className="absolute bg-pink-500 shadow-[0_0_15px_#ec4899] rounded-full animate-pulse z-10"
          style={{
            left: `calc(${(food.x / GRID_COLS) * 100}% + 2px)`,
            top: `calc(${(food.y / GRID_ROWS) * 100}% + 2px)`,
            width: `calc(${100 / GRID_COLS}% - 4px)`,
            height: `calc(${100 / GRID_ROWS}% - 4px)`
          }}
        />

        {/* Snake */}
        {snake.map((segment, index) => {
          const isHead = index === 0;
          return (
            <div 
              key={`${segment.x}-${segment.y}-${index}`}
              className="absolute"
              style={{
                left: `calc(${(segment.x / GRID_COLS) * 100}% + 1px)`,
                top: `calc(${(segment.y / GRID_ROWS) * 100}% + 1px)`,
                width: `calc(${100 / GRID_COLS}% - 2px)`,
                height: `calc(${100 / GRID_ROWS}% - 2px)`,
                backgroundColor: '#22d3ee',
                opacity: isHead ? 1 : Math.max(0.2, 1 - (index / snake.length)),
                boxShadow: isHead ? '0 0 10px #22d3ee' : 'none',
                borderRadius: isHead ? '2px' : '1px',
                zIndex: isHead ? 10 : 5
              }}
            />
          );
        })}
      </div>
      
      <div className="w-full mt-6 text-center text-[10px] text-white/30 font-mono tracking-widest flex items-center justify-center gap-4 uppercase mix-blend-screen shrink-0">
        <span><kbd className="border border-white/10 mx-0.5 px-1 rounded-sm">W</kbd> <kbd className="border border-white/10 mx-0.5 px-1 rounded-sm">A</kbd> <kbd className="border border-white/10 mx-0.5 px-1 rounded-sm">S</kbd> <kbd className="border border-white/10 mx-0.5 px-1 rounded-sm">D</kbd> or Arrows to move</span>
      </div>
    </div>
  );
}
