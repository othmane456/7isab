import React from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, Legend, AreaChart, Area
} from 'recharts';
import { motion } from 'framer-motion';
import { Award, TrendingUp, AlertTriangle, Calculator, Target, Sparkles, Zap, Star, BookOpen, FileText, Calendar, Clock } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Subject } from './GradeTable';

interface DashboardProps {
  subjects: Subject[];
}

// Tasks Overview Component
const TasksOverview = () => {
  const [tasks, setTasks] = React.useState<any[]>([]);

  React.useEffect(() => {
    const saved = localStorage.getItem('masar-tasks');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setTasks(parsed.map((task: any) => ({
          ...task,
          type: task.type || 'homework'
        })));
      } catch {
        setTasks([]);
      }
    }
  }, []);

  const homeworks = tasks.filter(t => t.type === 'homework' && !t.completed);
  const exams = tasks.filter(t => t.type === 'exam' && !t.completed).sort((a, b) => {
    if (!a.date) return 1;
    if (!b.date) return -1;
    return new Date(a.date).getTime() - new Date(b.date).getTime();
  });

  const getDaysUntil = (dateStr: string) => {
    const today = new Date();
    const examDate = new Date(dateStr);
    const diffTime = examDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {/* الواجبات المنزلية */}
      <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-blue-500/10 to-blue-900/10 backdrop-blur-xl p-5">
        <div className="flex items-center gap-2 mb-4">
          <BookOpen className="w-5 h-5 text-blue-400" />
          <h3 className="text-lg font-bold text-white">الواجبات المنزلية</h3>
          <span className="mr-auto bg-blue-500/20 text-blue-300 text-xs px-2 py-1 rounded-full">
            {homeworks.length}
          </span>
        </div>
        <div className="space-y-2 max-h-[200px] overflow-y-auto">
          {homeworks.length > 0 ? (
            homeworks.slice(0, 5).map((task) => (
              <div key={task.id} className="bg-white/5 border border-white/10 rounded-lg p-2 text-sm text-gray-200">
                {task.text}
              </div>
            ))
          ) : (
            <p className="text-center text-gray-500 text-sm py-4">لا توجد واجبات منزلية</p>
          )}
        </div>
      </div>

      {/* الفروض القادمة */}
      <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-purple-500/10 to-purple-900/10 backdrop-blur-xl p-5">
        <div className="flex items-center gap-2 mb-4">
          <FileText className="w-5 h-5 text-purple-400" />
          <h3 className="text-lg font-bold text-white">الفروض القادمة</h3>
          <span className="mr-auto bg-purple-500/20 text-purple-300 text-xs px-2 py-1 rounded-full">
            {exams.length}
          </span>
        </div>
        <div className="space-y-2 max-h-[200px] overflow-y-auto">
          {exams.length > 0 ? (
            exams.slice(0, 5).map((task) => (
              <div key={task.id} className="bg-white/5 border border-purple-500/20 rounded-lg p-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1">
                    <div className="text-sm font-medium text-gray-200">{task.text}</div>
                    {task.subject && <div className="text-xs text-gray-400 mt-1">📚 {task.subject}</div>}
                  </div>
                  {task.date && (
                    <div className="text-xs text-purple-300 bg-purple-500/20 px-2 py-1 rounded">
                      {getDaysUntil(task.date) === 0 ? 'اليوم' :
                        getDaysUntil(task.date) === 1 ? 'غداً' :
                          getDaysUntil(task.date) < 0 ? 'فات' :
                            `${getDaysUntil(task.date)} يوم`}
                    </div>
                  )}
                </div>
              </div>
            ))
          ) : (
            <p className="text-center text-gray-500 text-sm py-4">لا توجد فروض قادمة</p>
          )}
        </div>
      </div>
    </div>
  );
};

const Dashboard: React.FC<DashboardProps> = ({ subjects }) => {
  // Calculations
  const totalCoeff = subjects.reduce((acc, sub) => acc + sub.coefficient, 0);

  const weightedSum = subjects.reduce((acc, sub) => {
    const validGrades = sub.grades.filter(g => g !== '') as number[];
    if (validGrades.length === 0) return acc;
    const avg = validGrades.reduce((a, b) => a + b, 0) / validGrades.length;
    return acc + (avg * sub.coefficient);
  }, 0);

  const activeCoeffs = subjects.reduce((acc, sub) => {
    const hasGrades = sub.grades.some(g => g !== '');
    return hasGrades ? acc + sub.coefficient : acc;
  }, 0);

  const gpa = activeCoeffs > 0 ? (weightedSum / activeCoeffs).toFixed(2) : '0.00';
  const gpaNum = parseFloat(gpa);

  // Data for charts
  const barData = subjects.map(sub => {
    const validGrades = sub.grades.filter(g => g !== '') as number[];
    const avg = validGrades.length > 0 ? validGrades.reduce((a, b) => a + b, 0) / validGrades.length : 0;
    return {
      name: sub.name,
      average: parseFloat(avg.toFixed(2)),
      fullMark: 20
    };
  });

  const radarData = subjects.map(sub => {
    const validGrades = sub.grades.filter(g => g !== '') as number[];
    const avg = validGrades.length > 0 ? validGrades.reduce((a, b) => a + b, 0) / validGrades.length : 0;
    return {
      subject: sub.name,
      A: avg,
      fullMark: 20
    };
  });

  // Status Message Logic
  let statusMessage = "ابدأ رحلة التميز! أدخل نقاطك.";
  let StatusIcon = Calculator;
  let accentColor = "text-gray-400";
  let glowColor = "from-gray-500/20 to-gray-900/20";

  if (activeCoeffs > 0) {
    if (gpaNum >= 16) {
      statusMessage = "مستوى أسطوري! أنت في القمة 🚀";
      StatusIcon = Star;
      accentColor = "text-yellow-400";
      glowColor = "from-yellow-500/20 to-orange-600/20";
    } else if (gpaNum >= 14) {
      statusMessage = "عمل رائع! حافظ على هذا التوهج ✨";
      StatusIcon = Sparkles;
      accentColor = "text-secondary";
      glowColor = "from-cyan-500/20 to-blue-600/20";
    } else if (gpaNum >= 12) {
      statusMessage = "جيد، ولكن يمكنك الوصول للنجوم 🌟";
      StatusIcon = Zap;
      accentColor = "text-blue-400";
      glowColor = "from-blue-500/20 to-indigo-600/20";
    } else if (gpaNum >= 10) {
      statusMessage = "بداية مقبولة، ركز على المواد الأساسية 🎯";
      StatusIcon = Target;
      accentColor = "text-orange-400";
      glowColor = "from-orange-500/20 to-red-600/20";
    } else {
      statusMessage = "لا تستسلم! كل بطل له بداية صعبة 🔥";
      StatusIcon = AlertTriangle;
      accentColor = "text-red-500";
      glowColor = "from-red-500/20 to-red-900/20";
    }
  }

  return (
    <div className="space-y-8">
      {/* Tasks Overview Section */}
      <TasksOverview />

      {/* Hero Stats Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="lg:col-span-2"
        >
          <div className={`relative h-full rounded-3xl overflow-hidden border border-black/5 dark:border-white/10 bg-white/40 dark:bg-gradient-to-br ${glowColor} backdrop-blur-xl shadow-2xl group transition-colors duration-300`}>
            {/* Animated Background Elements */}
            <div className="absolute -top-20 -right-20 w-64 h-64 bg-primary/30 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-secondary/30 rounded-full blur-3xl animate-pulse delay-1000"></div>

            <div className="relative z-10 p-8 flex flex-col justify-between h-full">
              <div className="flex justify-between items-start">
                <div>
                  <h2 className="text-2xl font-bold text-black dark:text-white mb-2 flex items-center gap-2">
                    <Award className="w-6 h-6 text-primary" />
                    المعدل العام
                  </h2>
                  <p className="text-gray-600 dark:text-gray-400">المستوى الدراسي الحالي</p>
                </div>
                <div className={`p-3 rounded-2xl bg-white/20 dark:bg-white/5 border border-black/5 dark:border-white/10 ${accentColor}`}>
                  <StatusIcon className="w-8 h-8" />
                </div>
              </div>

              <div className="mt-8 flex items-baseline gap-4">
                <span className="text-7xl md:text-8xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-gray-800 via-gray-900 to-gray-600 dark:from-white dark:via-white dark:to-gray-400 drop-shadow-lg">
                  {gpa}
                </span>
                <span className="text-2xl text-gray-500 font-light">/ 20</span>
              </div>

              <div className="mt-6 py-3 px-4 rounded-xl bg-white/30 dark:bg-black/20 border border-black/5 dark:border-white/5 flex items-center gap-3 backdrop-blur-md">
                <div className={`w-2 h-2 rounded-full ${gpaNum >= 10 ? 'bg-green-500 shadow-[0_0_10px_#22c55e]' : 'bg-red-500 shadow-[0_0_10px_#ef4444]'} animate-pulse`}></div>
                <p className="text-lg font-medium text-black/80 dark:text-white/90">{statusMessage}</p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="space-y-6"
        >
          {/* High Score Card */}
          <div className="rounded-3xl border border-black/5 dark:border-white/10 bg-white/40 dark:bg-black/20 backdrop-blur-xl p-6 relative overflow-hidden transition-colors duration-300">
            <div className="absolute top-0 right-0 p-20 bg-secondary/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2"></div>
            <h3 className="text-lg font-bold text-gray-800 dark:text-gray-300 mb-4 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-secondary" />
              أفضل المواد
            </h3>
            <div className="space-y-3">
              {barData.filter(d => d.average >= 14).length > 0 ? (
                barData.filter(d => d.average >= 14).sort((a, b) => b.average - a.average).slice(0, 3).map((sub, i) => (
                  <div key={i} className="flex items-center justify-between bg-white/50 dark:bg-white/5 p-3 rounded-xl border border-black/5 dark:border-white/5 hover:bg-white/80 dark:hover:bg-white/10 transition-colors">
                    <span className="font-medium text-gray-800 dark:text-gray-200">{sub.name}</span>
                    <span className="font-bold text-secondary shadow-[0_0_10px_rgba(6,182,212,0.3)]">{sub.average}</span>
                  </div>
                ))
              ) : (
                <div className="text-center py-8 text-gray-500 text-sm">
                  <p>أدخل نقاطاً مميزة لتظهر هنا</p>
                </div>
              )}
            </div>
          </div>

          {/* Warning Card */}
          <div className="rounded-3xl border border-black/5 dark:border-white/10 bg-white/40 dark:bg-black/20 backdrop-blur-xl p-6 relative overflow-hidden transition-colors duration-300">
            <div className="absolute bottom-0 left-0 p-20 bg-red-500/10 rounded-full blur-2xl translate-y-1/2 -translate-x-1/2"></div>
            <h3 className="text-lg font-bold text-gray-800 dark:text-gray-300 mb-4 flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-red-400" />
              تحتاج لتركيز
            </h3>
            <div className="space-y-3">
              {barData.filter(d => d.average > 0 && d.average < 10).length > 0 ? (
                barData.filter(d => d.average > 0 && d.average < 10).slice(0, 2).map((sub, i) => (
                  <div key={i} className="flex items-center justify-between bg-red-500/10 p-3 rounded-xl border border-red-500/20">
                    <span className="font-medium text-gray-800 dark:text-gray-200">{sub.name}</span>
                    <span className="font-bold text-red-400">{sub.average}</span>
                  </div>
                ))
              ) : (
                <div className="text-center py-6 text-gray-500 text-sm">
                  <p>لا توجد نقاط ضعيفة حالياً ✨</p>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="rounded-3xl border border-black/5 dark:border-white/10 bg-white/40 dark:bg-black/20 backdrop-blur-xl p-6 shadow-xl transition-colors duration-300"
        >
          <h3 className="text-xl font-bold text-black dark:text-white mb-6 flex items-center gap-2">
            <div className="w-2 h-8 bg-primary rounded-full"></div>
            التحليل البياني للمواد
          </h3>
          <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData}>
                <defs>
                  <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity={1} />
                    <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(128,128,128,0.1)" />
                <XAxis dataKey="name" tick={{ fill: '#9ca3af', fontSize: 11 }} tickLine={false} axisLine={false} interval={0} angle={-45} textAnchor="end" height={60} />
                <YAxis domain={[0, 20]} hide />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(0,0,0,0.8)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '12px',
                    backdropFilter: 'blur(10px)',
                    color: '#fff'
                  }}
                  cursor={{ fill: 'rgba(128,128,128,0.05)' }}
                />
                <Bar
                  dataKey="average"
                  fill="url(#barGradient)"
                  radius={[6, 6, 0, 0]}
                  barSize={30}
                  animationDuration={1500}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="rounded-3xl border border-black/5 dark:border-white/10 bg-white/40 dark:bg-black/20 backdrop-blur-xl p-6 shadow-xl transition-colors duration-300"
        >
          <h3 className="text-xl font-bold text-black dark:text-white mb-6 flex items-center gap-2">
            <div className="w-2 h-8 bg-secondary rounded-full"></div>
            رادار التوازن
          </h3>
          <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="75%" data={radarData}>
                <PolarGrid stroke="rgba(128,128,128,0.1)" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#9ca3af', fontSize: 12 }} />
                <PolarRadiusAxis angle={30} domain={[0, 20]} tick={false} axisLine={false} />
                <Radar
                  name="المعدل"
                  dataKey="A"
                  stroke="hsl(var(--secondary))"
                  strokeWidth={3}
                  fill="hsl(var(--secondary))"
                  fillOpacity={0.4}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(0,0,0,0.8)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '12px',
                    color: '#fff'
                  }}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;
