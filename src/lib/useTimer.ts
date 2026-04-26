import { useState, useEffect, useCallback } from 'react';
import { TimerMode, AppSettings, DEFAULT_SETTINGS } from './types';

export function useTimer() {
  const [settings, setSettings] = useState<AppSettings>(DEFAULT_SETTINGS);
  const [mode, setMode] = useState<TimerMode>('pomodoro');
  const [timeLeft, setTimeLeft] = useState(DEFAULT_SETTINGS.pomodoroTime * 60);
  const [isActive, setIsActive] = useState(false);
  const [sessionCount, setSessionCount] = useState(0);

  // Sound effect
  const playSound = useCallback(() => {
    // A simple beep using Web Audio API
    try {
      const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContext) return;
      const ctx = new AudioContext();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.type = 'sine';
      osc.frequency.setValueAtTime(800, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(300, ctx.currentTime + 0.5);
      
      gain.gain.setValueAtTime(settings.volume, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.5);
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      osc.start();
      osc.stop(ctx.currentTime + 0.5);
    } catch (e) {
      console.error('Audio play failed', e);
    }
  }, [settings.volume]);

  useEffect(() => {
    // Update time when mode or settings change AND timer is not active
    if (!isActive) {
      const newTime = mode === 'pomodoro' 
        ? settings.pomodoroTime * 60 
        : mode === 'shortBreak' 
          ? settings.shortBreakTime * 60 
          : settings.longBreakTime * 60;
      setTimeLeft(newTime);
    }
  }, [mode, settings, isActive]);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | null = null;

    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((time) => time - 1);
      }, 1000);
    } else if (isActive && timeLeft === 0) {
      setIsActive(false);
      playSound();

      // Handle transitions
      if (mode === 'pomodoro') {
        const newCount = sessionCount + 1;
        setSessionCount(newCount);
        
        if (newCount % settings.longBreakInterval === 0) {
          setMode('longBreak');
        } else {
          setMode('shortBreak');
        }

        if (settings.autoStartBreaks) {
          // Slight delay to allow UI to update and sound to play
          setTimeout(() => setIsActive(true), 1500);
        }
      } else {
        setMode('pomodoro');
        if (settings.autoStartPomodoros) {
          setTimeout(() => setIsActive(true), 1500);
        }
      }
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isActive, timeLeft, mode, sessionCount, settings, playSound]);

  const toggleTimer = () => setIsActive(!isActive);
  
  const resetTimer = () => {
    setIsActive(false);
    const newTime = mode === 'pomodoro' 
      ? settings.pomodoroTime * 60 
      : mode === 'shortBreak' 
        ? settings.shortBreakTime * 60 
        : settings.longBreakTime * 60;
    setTimeLeft(newTime);
  };

  const changeMode = (newMode: TimerMode) => {
    setIsActive(false);
    setMode(newMode);
  };

  const updateSettings = (newSettings: AppSettings) => {
    setSettings(newSettings);
  };

  return {
    mode,
    timeLeft,
    isActive,
    sessionCount,
    settings,
    toggleTimer,
    resetTimer,
    changeMode,
    updateSettings
  };
}
