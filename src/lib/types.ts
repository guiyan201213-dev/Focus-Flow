export type TimerMode = 'pomodoro' | 'shortBreak' | 'longBreak';

export interface AppSettings {
  pomodoroTime: number; // in minutes
  shortBreakTime: number;
  longBreakTime: number;
  autoStartBreaks: boolean;
  autoStartPomodoros: boolean;
  longBreakInterval: number;
  volume: number;
}

export const DEFAULT_SETTINGS: AppSettings = {
  pomodoroTime: 25,
  shortBreakTime: 5,
  longBreakTime: 15,
  autoStartBreaks: false,
  autoStartPomodoros: false,
  longBreakInterval: 4,
  volume: 0.5,
};

export interface Task {
  id: string;
  text: string;
  completed: boolean;
}
