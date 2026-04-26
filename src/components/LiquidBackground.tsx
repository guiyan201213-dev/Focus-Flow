import { motion, AnimatePresence } from 'motion/react';
import { TimerMode } from '../lib/types';

interface LiquidBackgroundProps {
  mode: TimerMode;
  isActive: boolean;
}

const colors = {
  pomodoro: {
    color1: '#FF5E3A',
    color2: '#FF2A6D',
    color3: '#FF9A44',
  },
  shortBreak: {
    color1: '#00C9FF',
    color2: '#92FE9D',
    color3: '#00F0FF',
  },
  longBreak: {
    color1: '#8E2DE2',
    color2: '#4A00E0',
    color3: '#4facfe',
  },
};

export default function LiquidBackground({ mode, isActive }: LiquidBackgroundProps) {
  const currentColors = colors[mode];

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10 bg-[#050505]">
      <AnimatePresence>
        <motion.div
          key={mode + '1'}
          className="absolute inset-0 opacity-60"
          initial={{ opacity: 0 }}
          animate={{ opacity: isActive ? 0.8 : 0.4 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 2 }}
        >
          {/* Main big orb */}
          <motion.div
            animate={isActive ? {
              x: ['-10%', '10%', '-5%', '-10%'],
              y: ['0%', '15%', '-10%', '0%'],
              scale: [1, 1.1, 0.9, 1],
              rotate: [0, 90, 180, 360]
            } : {
              x: ['0%', '2%', '-2%', '0%'],
              y: ['0%', '2%', '-2%', '0%'],
              scale: [1, 1.02, 0.98, 1],
            }}
            transition={{ duration: isActive ? 20 : 30, repeat: Infinity, ease: 'linear' }}
            className="absolute top-[-20%] left-[-10%] w-[70vw] h-[70vw] rounded-full blur-[100px] mix-blend-screen"
            style={{ background: currentColors.color1 }}
          />

          {/* Secondary orb */}
          <motion.div
            animate={isActive ? {
              x: ['10%', '-15%', '5%', '10%'],
              y: ['10%', '-10%', '15%', '10%'],
              scale: [1, 1.2, 0.8, 1],
              rotate: [360, 180, 90, 0]
            } : {
              x: ['0%', '-2%', '2%', '0%'],
              y: ['0%', '-2%', '2%', '0%'],
              scale: [1, 1.05, 0.95, 1],
            }}
            transition={{ duration: isActive ? 25 : 35, repeat: Infinity, ease: 'linear' }}
            className="absolute top-[20%] right-[-10%] w-[60vw] h-[60vw] rounded-full blur-[120px] mix-blend-screen"
            style={{ background: currentColors.color2 }}
          />

          {/* Bottom orb */}
          <motion.div
            animate={isActive ? {
              x: ['0%', '20%', '-20%', '0%'],
              y: ['-10%', '10%', '20%', '-10%'],
              scale: [1, 0.9, 1.1, 1]
            } : {
              x: ['0%', '3%', '-3%', '0%'],
              y: ['0%', '3%', '-3%', '0%'],
              scale: [1, 0.98, 1.02, 1]
            }}
            transition={{ duration: isActive ? 22 : 32, repeat: Infinity, ease: 'linear' }}
            className="absolute bottom-[-20%] left-[20%] w-[80vw] h-[80vw] rounded-full blur-[140px] mix-blend-screen"
            style={{ background: currentColors.color3, opacity: 0.7 }}
          />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
