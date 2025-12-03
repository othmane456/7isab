import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Circle, Clock, Plus, Trash2, Play, Pause, RotateCcw, Brain, Coffee, BookOpen, FileText, Calendar } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

// --- Todo List Component ---
interface Task {
  id: string;
  text: string;
  completed: boolean;
  type: 'homework' | 'exam';
  date?: string;
  subject?: string;
  title?: string;
}

const TodoList = () => {
  const [tasks, setTasks] = useState<Task[]>(() => {
    const saved = localStorage.getItem('masar-tasks');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        // تحويل المهام القديمة إلى النظام الجديد
        return parsed.map((task: any) => ({
          ...task,
          type: task.type || 'homework'
        }));
      } catch {
        return [];
      }
    }
    return [];
  });

  const [newTask, setNewTask] = useState('');
  const [taskType, setTaskType] = useState<'homework' | 'exam'>('homework');
  const [examDate, setExamDate] = useState('');
  const [examSubject, setExamSubject] = useState('');
  const [examTitle, setExamTitle] = useState('');

  useEffect(() => {
    localStorage.setItem('masar-tasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTask.trim()) return;

    const newTaskObj: Task = {
      id: Date.now().toString(),
      text: newTask,
      completed: false,
      type: taskType,
    };

    if (taskType === 'exam') {
      newTaskObj.date = examDate;
      newTaskObj.subject = examSubject;
      newTaskObj.title = examTitle;
    }

    setTasks([...tasks, newTaskObj]);
    setNewTask('');
    setExamDate('');
    setExamSubject('');
    setExamTitle('');
  };

  const toggleTask = (id: string) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTask = (id: string) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  return (
    <Card className="bg-black/20 backdrop-blur-xl border-white/10 h-full">
      <CardHeader>
        <CardTitle className="text-white flex items-center gap-2">
          <CheckCircle2 className="text-emerald-400" />
          مهام الدراسة
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={addTask} className="space-y-3 mb-4">
          {/* نوع المهمة */}
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setTaskType('homework')}
              className={cn(
                "flex-1 py-2 px-4 rounded-lg border transition-all flex items-center justify-center gap-2",
                taskType === 'homework'
                  ? "bg-blue-500 border-blue-400 text-white"
                  : "bg-white/5 border-white/10 text-white/60 hover:bg-white/10"
              )}
            >
              <BookOpen className="w-4 h-4" />
              واجب منزلي
            </button>
            <button
              type="button"
              onClick={() => setTaskType('exam')}
              className={cn(
                "flex-1 py-2 px-4 rounded-lg border transition-all flex items-center justify-center gap-2",
                taskType === 'exam'
                  ? "bg-purple-500 border-purple-400 text-white"
                  : "bg-white/5 border-white/10 text-white/60 hover:bg-white/10"
              )}
            >
              <FileText className="w-4 h-4" />
              فرض
            </button>
          </div>

          {/* حقل النص الأساسي */}
          <Input
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            placeholder={taskType === 'homework' ? "أضف واجب منزلي..." : "وصف الفرض..."}
            className="bg-white/5 border-white/10 text-white placeholder:text-white/40"
          />

          {/* حقول إضافية للفروض */}
          {taskType === 'exam' && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="space-y-2"
            >
              <Input
                value={examTitle}
                onChange={(e) => setExamTitle(e.target.value)}
                placeholder="عنوان الفرض"
                className="bg-white/5 border-white/10 text-white placeholder:text-white/40"
              />
              <Input
                value={examSubject}
                onChange={(e) => setExamSubject(e.target.value)}
                placeholder="المادة"
                className="bg-white/5 border-white/10 text-white placeholder:text-white/40"
              />
              <div className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-lg px-3 py-2">
                <Calendar className="w-4 h-4 text-white/60" />
                <input
                  type="date"
                  value={examDate}
                  onChange={(e) => setExamDate(e.target.value)}
                  className="flex-1 bg-transparent text-white text-sm outline-none"
                />
              </div>
            </motion.div>
          )}

          <Button type="submit" className="w-full bg-emerald-500 hover:bg-emerald-600">
            <Plus className="w-4 h-4 mr-2" />
            إضافة {taskType === 'homework' ? 'واجب' : 'فرض'}
          </Button>
        </form>

        <div className="space-y-2 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
          <AnimatePresence initial={false}>
            {tasks.map(task => (
              <motion.div
                key={task.id}
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className={cn(
                  "p-3 rounded-lg border group hover:bg-white/10 transition-colors",
                  task.type === 'exam'
                    ? "bg-purple-500/10 border-purple-500/20"
                    : "bg-white/5 border-white/5"
                )}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3 flex-1 overflow-hidden">
                    <button onClick={() => toggleTask(task.id)} className="shrink-0 mt-0.5">
                      {task.completed ? (
                        <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                      ) : (
                        <Circle className="w-5 h-5 text-gray-400" />
                      )}
                    </button>

                    <div className="flex-1 overflow-hidden">
                      <div className="flex items-center gap-2 mb-1">
                        {task.type === 'exam' ? (
                          <FileText className="w-4 h-4 text-purple-400 shrink-0" />
                        ) : (
                          <BookOpen className="w-4 h-4 text-blue-400 shrink-0" />
                        )}
                        <span className={cn(
                          "text-sm font-medium truncate",
                          task.completed ? "line-through text-gray-500" : "text-gray-200"
                        )}>
                          {task.text}
                        </span>
                      </div>

                      {task.type === 'exam' && (task.title || task.subject || task.date) && (
                        <div className="text-xs text-gray-400 space-y-0.5 mt-1">
                          {task.title && <div>📌 {task.title}</div>}
                          {task.subject && <div>📚 {task.subject}</div>}
                          {task.date && <div>📅 {new Date(task.date).toLocaleDateString('ar-MA')}</div>}
                        </div>
                      )}
                    </div>
                  </div>

                  <button
                    onClick={() => deleteTask(task.id)}
                    className="text-gray-500 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity shrink-0"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            ))}
            {tasks.length === 0 && (
              <p className="text-center text-gray-500 py-4 text-sm">لا توجد مهام. أضف واحدة لتبدأ!</p>
            )}
          </AnimatePresence>
        </div>
      </CardContent>
    </Card>
  );
};

// --- Pomodoro Timer Component ---
const PomodoroTimer = () => {
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isActive, setIsActive] = useState(false);
  const [mode, setMode] = useState<'focus' | 'break'>('focus');

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => setTimeLeft(t => t - 1), 1000);
    } else if (timeLeft === 0) {
      setIsActive(false);
      // Optional: Play sound here
    }
    return () => clearInterval(interval);
  }, [isActive, timeLeft]);

  const toggleTimer = () => setIsActive(!isActive);
  const resetTimer = () => {
    setIsActive(false);
    setTimeLeft(mode === 'focus' ? 25 * 60 : 5 * 60);
  };

  const setTimerMode = (newMode: 'focus' | 'break') => {
    setMode(newMode);
    setIsActive(false);
    setTimeLeft(newMode === 'focus' ? 25 * 60 : 5 * 60);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const progress = mode === 'focus'
    ? ((25 * 60 - timeLeft) / (25 * 60)) * 100
    : ((5 * 60 - timeLeft) / (5 * 60)) * 100;

  return (
    <Card className="bg-black/20 backdrop-blur-xl border-white/10 h-full relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent pointer-events-none" />
      <CardHeader>
        <CardTitle className="text-white flex items-center gap-2 z-10">
          <Clock className="text-primary" />
          مؤقت التركيز (Pomodoro)
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col items-center justify-center z-10 relative space-y-6">
        <div className="flex gap-2 bg-white/5 p-1 rounded-lg">
          <button
            onClick={() => setTimerMode('focus')}
            className={cn(
              "px-4 py-1.5 rounded-md text-sm font-medium transition-all",
              mode === 'focus' ? "bg-primary text-white shadow-lg" : "text-gray-400 hover:text-white"
            )}
          >
            <div className="flex items-center gap-2"><Brain className="w-3 h-3" /> تركيز</div>
          </button>
          <button
            onClick={() => setTimerMode('break')}
            className={cn(
              "px-4 py-1.5 rounded-md text-sm font-medium transition-all",
              mode === 'break' ? "bg-secondary text-black shadow-lg" : "text-gray-400 hover:text-white"
            )}
          >
            <div className="flex items-center gap-2"><Coffee className="w-3 h-3" /> استراحة</div>
          </button>
        </div>

        <div className="relative w-48 h-48 flex items-center justify-center">
          {/* Circular Progress SVG */}
          <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="8" className="text-white/5" />
            <motion.circle
              cx="50" cy="50" r="45"
              fill="none"
              stroke="currentColor"
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray="283"
              strokeDashoffset={283 - (283 * progress) / 100}
              className={mode === 'focus' ? "text-primary" : "text-secondary"}
              initial={{ strokeDashoffset: 283 }}
              animate={{ strokeDashoffset: 283 - (283 * progress) / 100 }}
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center flex-col">
            <span className="text-5xl font-bold font-mono text-white tracking-wider">{formatTime(timeLeft)}</span>
            <span className="text-xs text-gray-400 mt-1">{isActive ? 'جاري العمل...' : 'متوقف'}</span>
          </div>
        </div>

        <div className="flex gap-4">
          <Button size="lg" onClick={toggleTimer} className={cn("w-32", isActive ? "bg-yellow-500 hover:bg-yellow-600" : "bg-primary hover:bg-primary/90")}>
            {isActive ? <Pause className="mr-2 w-5 h-5" /> : <Play className="mr-2 w-5 h-5" />}
            {isActive ? 'إيقاف' : 'بدء'}
          </Button>
          <Button size="icon" variant="outline" onClick={resetTimer} className="border-white/10 bg-transparent text-white hover:bg-white/10">
            <RotateCcw className="w-5 h-5" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default function StudyTools() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <motion.div initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.4 }}>
        <TodoList />
      </motion.div>
      <motion.div initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.5 }}>
        <PomodoroTimer />
      </motion.div>
    </div>
  );
}
