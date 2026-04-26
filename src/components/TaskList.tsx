import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check, Plus, Trash2 } from 'lucide-react';
import { Task } from '../lib/types';

interface TaskListProps {
  tasks: Task[];
  setTasks: (tasks: Task[] | ((prev: Task[]) => Task[])) => void;
}

export default function TaskList({ tasks, setTasks }: TaskListProps) {
  const [newTask, setNewTask] = useState('');

  const addTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTask.trim()) return;
    setTasks(prev => [...prev, { id: Date.now().toString(), text: newTask.trim(), completed: false }]);
    setNewTask('');
  };

  const toggleTask = (id: string) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTask = (id: string) => {
    setTasks(prev => prev.filter(t => t.id !== id));
  };

  return (
    <div className="w-full max-w-sm mt-8 mx-auto flex flex-col gap-4">
      <form onSubmit={addTask} className="relative w-full">
        <input 
          type="text" 
          placeholder="What are you working on?" 
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          className="w-full glass-input rounded-2xl py-3 px-4 pr-12 placeholder-white/50 text-sm"
        />
        <button 
          type="submit" 
          disabled={!newTask.trim()}
          className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 rounded-xl text-white/50 hover:text-white hover:bg-white/10 disabled:opacity-50 transition-all"
        >
          <Plus size={18} />
        </button>
      </form>

      <div className="flex flex-col gap-2 max-h-[30vh] overflow-y-auto px-1 py-1">
        <AnimatePresence initial={false}>
          {tasks.map(task => (
            <motion.div
              key={task.id}
              initial={{ opacity: 0, height: 0, scale: 0.95 }}
              animate={{ opacity: 1, height: 'auto', scale: 1 }}
              exit={{ opacity: 0, height: 0, scale: 0.95, margin: 0 }}
              transition={{ duration: 0.2 }}
              className={`group flex items-center justify-between p-3 rounded-2xl border ${
                task.completed 
                  ? 'bg-black/20 border-white/5 border-dashed' 
                  : 'glass-panel border-white/10'
              } transition-all`}
            >
              <div 
                className="flex items-center gap-3 cursor-pointer flex-1"
                onClick={() => toggleTask(task.id)}
              >
                <div className={`w-5 h-5 rounded-full border flex items-center justify-center transition-all ${
                  task.completed ? 'bg-white/20 border-transparent' : 'border-white/30'
                }`}>
                  {task.completed && <Check size={12} className="text-white" />}
                </div>
                <span className={`text-sm ${task.completed ? 'line-through opacity-50' : 'opacity-90'}`}>
                  {task.text}
                </span>
              </div>
              <button 
                onClick={() => deleteTask(task.id)}
                className="opacity-0 group-hover:opacity-100 p-1.5 hover:bg-white/10 rounded-lg text-white/50 hover:text-white transition-all transform hover:scale-110"
              >
                <Trash2 size={16} />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
        
        {tasks.length === 0 && (
          <div className="text-center py-4 text-white/40 text-sm italic">
            Add a task to focus on...
          </div>
        )}
      </div>
    </div>
  );
}
