import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';
import { AppSettings } from '../lib/types';
import { useState, useEffect } from 'react';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  settings: AppSettings;
  onSave: (settings: AppSettings) => void;
}

export default function SettingsModal({ isOpen, onClose, settings, onSave }: SettingsModalProps) {
  const [localSettings, setLocalSettings] = useState<AppSettings>(settings);

  useEffect(() => {
    setLocalSettings(settings);
  }, [settings, isOpen]);

  const handleChange = (key: keyof AppSettings, value: number | boolean) => {
    setLocalSettings(prev => ({ ...prev, [key]: value }));
  };

  const handleSave = () => {
    onSave(localSettings);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 10 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="relative w-full max-w-md p-6 glass-panel rounded-[32px] flex flex-col gap-6"
          >
            <div className="flex justify-between items-center border-b border-white/10 pb-4">
              <h2 className="text-2xl font-light tracking-wide">Settings</h2>
              <button 
                onClick={onClose}
                className="p-2 rounded-full hover:bg-white/10 transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-6 max-h-[60vh] overflow-y-auto pr-2">
              <div className="space-y-4">
                <h3 className="text-sm uppercase tracking-wider text-white/60 font-medium">Timer (minutes)</h3>
                <div className="grid grid-cols-3 gap-4">
                  <div className="flex flex-col gap-2">
                    <label className="text-xs text-white/80">Pomodoro</label>
                    <input 
                      type="number" 
                      min="1" max="90"
                      value={localSettings.pomodoroTime}
                      onChange={(e) => handleChange('pomodoroTime', Number(e.target.value))}
                      className="glass-input rounded-xl px-3 py-2 text-center"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-xs text-white/80">Short Break</label>
                    <input 
                      type="number" 
                      min="1" max="30"
                      value={localSettings.shortBreakTime}
                      onChange={(e) => handleChange('shortBreakTime', Number(e.target.value))}
                      className="glass-input rounded-xl px-3 py-2 text-center"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-xs text-white/80">Long Break</label>
                    <input 
                      type="number" 
                      min="1" max="60"
                      value={localSettings.longBreakTime}
                      onChange={(e) => handleChange('longBreakTime', Number(e.target.value))}
                      className="glass-input rounded-xl px-3 py-2 text-center"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-sm uppercase tracking-wider text-white/60 font-medium">Automation</h3>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-white/90">Auto-start Breaks</span>
                  <input 
                    type="checkbox"
                    checked={localSettings.autoStartBreaks}
                    onChange={(e) => handleChange('autoStartBreaks', e.target.checked)}
                    className="w-5 h-5 accent-white"
                  />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-white/90">Auto-start Pomodoros</span>
                  <input 
                    type="checkbox"
                    checked={localSettings.autoStartPomodoros}
                    onChange={(e) => handleChange('autoStartPomodoros', e.target.checked)}
                    className="w-5 h-5 accent-white"
                  />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-white/90">Long Break Interval</span>
                  <input 
                    type="number" 
                    min="1" max="10"
                    value={localSettings.longBreakInterval}
                    onChange={(e) => handleChange('longBreakInterval', Number(e.target.value))}
                    className="glass-input rounded-xl px-3 py-1 text-center w-16"
                  />
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-sm uppercase tracking-wider text-white/60 font-medium">Sound</h3>
                <div className="flex flex-col gap-2">
                  <label className="text-sm text-white/90 flex justify-between">
                    <span>Volume</span>
                    <span>{Math.round(localSettings.volume * 100)}%</span>
                  </label>
                  <input 
                    type="range"
                    min="0" max="1" step="0.05"
                    value={localSettings.volume}
                    onChange={(e) => handleChange('volume', Number(e.target.value))}
                    className="w-full accent-white"
                  />
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-white/10 flex justify-end">
              <button 
                onClick={handleSave}
                className="bg-white/20 hover:bg-white/30 text-white px-6 py-2 rounded-full transition-colors font-medium backdrop-blur-md"
              >
                Save Changes
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
