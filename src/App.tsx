import { useState, useEffect } from 'react';
import { Settings, Play, Pause, RotateCw } from 'lucide-react';
import { motion } from 'motion/react';
import { useTimer } from './lib/useTimer';
import { Task } from './lib/types';
import LiquidBackground from './components/LiquidBackground';
import SettingsModal from './components/SettingsModal';
import TaskList from './components/TaskList';

function formatTime(seconds: number) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
}

const MODES = [
  { id: 'pomodoro', label: 'Pomodoro' },
  { id: 'shortBreak', label: 'Short Break' },
  { id: 'longBreak', label: 'Long Break' },
] as const;

export default function App() {
  const {
    mode,
    timeLeft,
    isActive,
    sessionCount,
    settings,
    toggleTimer,
    resetTimer,
    changeMode,
    updateSettings
  } = useTimer();

  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [tasks, setTasks] = useState<Task[]>([]);

  // Calculate total time for current mode to animate progress ring
  const totalTime = mode === 'pomodoro' 
    ? settings.pomodoroTime * 60 
    : mode === 'shortBreak' 
      ? settings.shortBreakTime * 60 
      : settings.longBreakTime * 60;
  
  const progress = totalTime > 0 ? ((totalTime - timeLeft) / totalTime) * 100 : 0;
  
  // Update document title with timer
  useEffect(() => {
    document.title = `${formatTime(timeLeft)} - Focus`;
  }, [timeLeft]);

  return (
    <div className="relative min-h-screen w-full flex flex-col items-center py-12 px-4 selection:bg-white/30 font-sans">
      <LiquidBackground mode={mode} isActive={isActive} />
      
      {/* Top Navbar */}
      <div className="w-full max-w-2xl flex justify-between items-center mb-8 relative z-10">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center font-bold text-sm shadow-[0_0_15px_rgba(255,255,255,0.2)]">
            F
          </div>
          <span className="font-medium tracking-wide">Focus Flow</span>
        </div>
        <button 
          onClick={() => setIsSettingsOpen(true)}
          className="glass-button p-3 rounded-full hover:rotate-90 transition-transform duration-500"
        >
          <Settings size={20} />
        </button>
      </div>

      {/* Main Glass Panel */}
      <motion.div 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="relative z-10 w-full max-w-md glass-panel p-8 rounded-[40px] flex flex-col items-center border-[0.5px] border-white/20 shadow-[0_40px_80px_rgba(0,0,0,0.4),inset_0_2px_4px_rgba(255,255,255,0.3)]"
      >
        {/* Mode Selector */}
        <div className="flex p-1 bg-black/20 backdrop-blur-md rounded-full mb-10 w-full">
          {MODES.map((m) => (
            <button
              key={m.id}
              onClick={() => changeMode(m.id as any)}
              className={`relative flex-1 py-2 text-xs font-semibold uppercase tracking-wider rounded-full transition-colors z-10 ${
                mode === m.id ? 'text-black' : 'text-white/70 hover:text-white'
              }`}
            >
              {mode === m.id && (
                <motion.div
                  layoutId="activeMode"
                  className="absolute inset-0 bg-white/90 shadow-[0_4px_12px_rgba(255,255,255,0.3)] rounded-full -z-10"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
              {m.label}
            </button>
          ))}
        </div>

        {/* Circular Timer UI */}
        <div className="relative w-64 h-64 flex items-center justify-center mb-10">
          <svg className="absolute inset-0 w-full h-full -rotate-90 drop-shadow-2xl">
            {/* Background ring */}
            <circle
              cx="128"
              cy="128"
              r="120"
              stroke="rgba(255,255,255,0.1)"
              strokeWidth="6"
              fill="none"
            />
            {/* Progress ring */}
            <motion.circle
              cx="128"
              cy="128"
              r="120"
              stroke="white"
              strokeWidth="8"
              fill="none"
              strokeLinecap="round"
              initial={{ strokeDasharray: 2 * Math.PI * 120, strokeDashoffset: 2 * Math.PI * 120 }}
              animate={{ 
                strokeDashoffset: (2 * Math.PI * 120) * (1 - progress / 100)
              }}
              transition={{ duration: 1, ease: 'linear' }}
              style={{
                filter: 'drop-shadow(0 0 8px rgba(255,255,255,0.5))'
              }}
            />
          </svg>

          {/* Time Display */}
          <div className="flex flex-col items-center z-10">
            <span className="text-[5rem] font-light tracking-tighter leading-none" style={{ fontVariantNumeric: 'tabular-nums' }}>
              {formatTime(timeLeft)}
            </span>
            <span className="text-white/60 text-sm mt-2 uppercase tracking-widest font-medium">
              {mode === 'pomodoro' ? 'Focus' : 'Break'}
            </span>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-6">
          <button
            onClick={toggleTimer}
            className={`w-20 h-20 rounded-full flex items-center justify-center transition-all ${
              isActive 
                ? 'bg-white/10 backdrop-blur-md border-[0.5px] border-white/20 shadow-inner' 
                : 'bg-white text-black shadow-[0_10px_25px_rgba(255,255,255,0.3)] hover:scale-105 active:scale-95'
            }`}
          >
            {isActive ? (
              <Pause size={32} className="fill-current text-white/90" />
            ) : (
              <Play size={32} className="fill-current ml-2" />
            )}
          </button>
          
          <motion.button
            whileTap={{ rotate: -180 }}
            onClick={resetTimer}
            className="w-12 h-12 rounded-full glass-button flex items-center justify-center"
          >
            <RotateCw size={20} className="text-white/80" />
          </motion.button>
        </div>

        <div className="mt-8 pt-6 border-t border-white/10 w-full text-center">
          <p className="text-sm text-white/50 tracking-wide">
            Session: <span className="font-semibold text-white/90">{sessionCount}</span>
            <span className="mx-2">•</span> 
            Level: <span className="font-semibold text-white/90">{Math.floor(sessionCount/settings.longBreakInterval)}</span>
          </p>
        </div>
      </motion.div>

      {/* Task List below the timer */}
      <div className="relative z-10 w-full">
        <TaskList tasks={tasks} setTasks={setTasks} />
      </div>

      <SettingsModal 
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        settings={settings}
        onSave={updateSettings}
      />
    </div>
  );
}

