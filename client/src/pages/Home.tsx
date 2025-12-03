import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import GradeTable, { Subject } from '@/components/GradeTable';
import Dashboard from '@/components/Dashboard';
import BackgroundScene from '@/components/BackgroundScene';
import StudyTools from '@/components/StudyTools';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { LayoutDashboard, Table2, GraduationCap, CheckSquare } from 'lucide-react';


// Initial Data
const INITIAL_SUBJECTS: Subject[] = [
  { id: 'math', name: 'الرياضيات', coefficient: 4, grades: ['', '', '', ''] },
  { id: 'phys', name: 'الفيزياء', coefficient: 4, grades: ['', '', '', ''] },
  { id: 'svt', name: 'علوم الحياة والأرض', coefficient: 4, grades: ['', '', '', ''] },
  { id: 'info', name: 'المعلوميات', coefficient: 2, grades: ['', '', '', ''] },
  { id: 'eng', name: 'الإنجليزية', coefficient: 3, grades: ['', '', '', ''] },
  { id: 'philo', name: 'الفلسفة', coefficient: 2, grades: ['', '', '', ''] },
  { id: 'soc', name: 'الاجتماعيات', coefficient: 2, grades: ['', '', '', ''] },
  { id: 'islamic', name: 'التربية الإسلامية', coefficient: 2, grades: ['', '', '', ''] },
  { id: 'pe', name: 'التربية البدنية', coefficient: 2, grades: ['', '', '', ''] },
];


export default function Home() {
  const [subjects, setSubjects] = useState<Subject[]>(() => {
    const saved = localStorage.getItem('masar-grades');
    return saved ? JSON.parse(saved) : INITIAL_SUBJECTS;
  });

  useEffect(() => {
    localStorage.setItem('masar-grades', JSON.stringify(subjects));
  }, [subjects]);

  const handleGradeChange = (subjectId: string, gradeIndex: number, value: string) => {
    if (value !== '' && (isNaN(Number(value)) || Number(value) < 0 || Number(value) > 20)) return;

    setSubjects(prev => prev.map(sub => {
      if (sub.id === subjectId) {
        const newGrades = [...sub.grades];
        newGrades[gradeIndex] = value === '' ? '' : Number(value);
        return { ...sub, grades: newGrades };
      }
      return sub;
    }));
  };

  const handleResetGrades = () => {
    if (window.confirm('هل أنت متأكد من حذف جميع النقاط؟ لا يمكن التراجع عن هذا الإجراء.')) {
      setSubjects(prev => prev.map(sub => ({ ...sub, grades: ['', '', '', ''] })));
    }
  };

  const handleUpdateCoefficients = (newCoefficients: { [id: string]: number }) => {
    setSubjects(prev => prev.map(sub => ({
      ...sub,
      coefficient: newCoefficients[sub.id] !== undefined ? newCoefficients[sub.id] : sub.coefficient
    })));
  };

  return (
    <div className="min-h-screen relative overflow-x-hidden font-cairo selection:bg-primary/30 selection:text-primary-foreground transition-colors duration-300" dir="rtl">
      {/* Optimized Interactive 3D Background */}
      <BackgroundScene />

      {/* Professional Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black/40 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20">
            {/* Logo Section */}
            <motion.div
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="flex items-center gap-3"
            >
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-primary to-secondary rounded-full blur-md opacity-50"></div>
                <img
                  src="/noqti_pro_logo.png"
                  alt="نقطي PRO"
                  className="relative w-10 h-10 sm:w-12 sm:h-12"
                />
              </div>
              <div className="flex flex-col">
                <span className="text-white font-bold text-lg sm:text-xl bg-clip-text text-transparent bg-gradient-to-r from-white to-blue-100">
                  نقطي PRO
                </span>
                <span className="text-white/60 text-xs hidden sm:block">رحلتك نحو التميز</span>
              </div>
            </motion.div>

            {/* Center Badge */}
            <motion.div
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="hidden md:flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-full border border-white/10"
            >
              <GraduationCap className="w-5 h-5 text-primary" />
              <span className="text-white/90 text-sm font-medium">منصة تتبع النقاط الذكية</span>
            </motion.div>

            {/* Right Section - Stats */}
            <motion.div
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="flex items-center gap-2 sm:gap-4"
            >
              <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-white/5 rounded-full border border-white/10">
                <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
                <span className="text-white/80 text-xs sm:text-sm">متصل</span>
              </div>
            </motion.div>
          </div>
        </div>
      </nav>

      {/* Hero Section - with top padding for fixed navbar */}
      <div className="relative pt-24 sm:pt-28 pb-8 px-4 flex flex-col items-center justify-center text-center z-10">
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
          className="w-16 h-16 md:w-20 md:h-20 bg-gradient-to-br from-primary to-secondary rounded-3xl flex items-center justify-center shadow-[0_0_40px_rgba(139,92,246,0.5)] mb-6 border border-white/20 backdrop-blur-md"
        >
          <GraduationCap className="w-8 h-8 md:w-10 md:h-10 text-white" />
        </motion.div>

        <motion.h1
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-3xl sm:text-4xl md:text-6xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-white via-blue-100 to-gray-300 drop-shadow-sm px-4"
        >
          نقطي <span className="text-primary">PRO</span>
        </motion.h1>

        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-white/80 text-sm sm:text-base md:text-lg max-w-2xl mx-auto leading-relaxed px-4"
        >
          "النجاح ليس مجرد أرقام، بل رحلة من الإصرار والتطور. تتبع تقدمك، حلل أداءك، وارتقِ بمستواك نحو التميز"
        </motion.p>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 pb-20 relative z-10">
        <Tabs defaultValue="table" className="w-full space-y-8">

          {/* Desktop Navigation */}
          <div className="hidden md:flex justify-center">
            <TabsList className="bg-black/40 backdrop-blur-xl border border-white/10 p-1.5 h-14 lg:h-16 rounded-full w-full max-w-3xl grid grid-cols-3 shadow-2xl">
              <TabsTrigger
                value="table"
                className="rounded-full h-full data-[state=active]:bg-primary data-[state=active]:text-white text-white/70 text-base lg:text-lg font-medium transition-all duration-300 hover:bg-white/10 hover:text-white flex items-center justify-center gap-2"
              >
                <Table2 className="w-4 h-4 lg:w-5 lg:h-5" />
                <span className="hidden lg:inline">جدول النقاط</span>
                <span className="lg:hidden">النقاط</span>
              </TabsTrigger>
              <TabsTrigger
                value="dashboard"
                className="rounded-full h-full data-[state=active]:bg-secondary data-[state=active]:text-black text-white/70 text-base lg:text-lg font-medium transition-all duration-300 hover:bg-white/10 hover:text-white flex items-center justify-center gap-2"
              >
                <LayoutDashboard className="w-4 h-4 lg:w-5 lg:h-5" />
                <span className="hidden lg:inline">مركز التحليل</span>
                <span className="lg:hidden">التحليل</span>
              </TabsTrigger>
              <TabsTrigger
                value="tools"
                className="rounded-full h-full data-[state=active]:bg-pink-500 data-[state=active]:text-white text-white/70 text-base lg:text-lg font-medium transition-all duration-300 hover:bg-white/10 hover:text-white flex items-center justify-center gap-2"
              >
                <CheckSquare className="w-4 h-4 lg:w-5 lg:h-5" />
                <span className="hidden lg:inline">أدوات الدراسة</span>
                <span className="lg:hidden">أدوات</span>
              </TabsTrigger>
            </TabsList>
          </div>

          {/* Mobile Navigation */}
          <div className="md:hidden flex justify-center mb-6 px-2">
            <TabsList className="bg-black/40 backdrop-blur-xl border border-white/10 p-1 h-12 rounded-full flex gap-1 shadow-2xl w-full max-w-md">
              <TabsTrigger value="table" className="rounded-full flex-1 px-3 text-xs sm:text-sm data-[state=active]:bg-primary data-[state=active]:text-white text-white/70 transition-all">النقاط</TabsTrigger>
              <TabsTrigger value="dashboard" className="rounded-full flex-1 px-3 text-xs sm:text-sm data-[state=active]:bg-secondary data-[state=active]:text-black text-white/70 transition-all">التحليل</TabsTrigger>
              <TabsTrigger value="tools" className="rounded-full flex-1 px-3 text-xs sm:text-sm data-[state=active]:bg-pink-500 data-[state=active]:text-white text-white/70 transition-all">أدوات</TabsTrigger>
            </TabsList>
          </div>

          <AnimatePresence mode="wait">
            <TabsContent value="table" className="outline-none">
              <GradeTable
                subjects={subjects}
                onGradeChange={handleGradeChange}
                onResetGrades={handleResetGrades}
                onUpdateCoefficients={handleUpdateCoefficients}
              />
            </TabsContent>

            <TabsContent value="dashboard" className="outline-none">
              <Dashboard subjects={subjects} />
            </TabsContent>

            <TabsContent value="tools" className="outline-none">
              <StudyTools />
            </TabsContent>
          </AnimatePresence>
        </Tabs>
      </div>

      {/* Footer */}
      <footer className="py-8 text-center text-gray-500 text-xs md:text-sm relative z-10 border-t border-white/5 mt-12">
        <div className="flex justify-center gap-4 mb-4">
          <a href="#" className="hover:text-primary transition-colors">سياسة الخصوصية</a>
          <a href="#" className="hover:text-primary transition-colors">حول الموقع</a>
          <a href="#" className="hover:text-primary transition-colors">اتصل بنا</a>
        </div>
        <p>جميع الحقوق محفوظة &copy; 2025 منصة نقطي</p>
      </footer>
    </div>
  );
}
