import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Trash2, Settings2, Save, X } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose
} from "@/components/ui/dialog";
import { Label } from '@/components/ui/label';

export type Subject = {
  id: string;
  name: string;
  coefficient: number;
  grades: (number | '')[];
};

interface GradeTableProps {
  subjects: Subject[];
  onGradeChange: (subjectId: string, gradeIndex: number, value: string) => void;
  onResetGrades: () => void;
  onUpdateCoefficients: (newCoefficients: { [id: string]: number }) => void;
}

const GradeTable: React.FC<GradeTableProps> = ({ 
  subjects, 
  onGradeChange, 
  onResetGrades,
  onUpdateCoefficients 
}) => {
  const [isEditingCoeffs, setIsEditingCoeffs] = useState(false);
  const [tempCoeffs, setTempCoeffs] = useState<{ [id: string]: number }>({});

  const handleOpenCoeffs = () => {
    const current = subjects.reduce((acc, sub) => ({ ...acc, [sub.id]: sub.coefficient }), {});
    setTempCoeffs(current);
    setIsEditingCoeffs(true);
  };

  const handleSaveCoeffs = () => {
    onUpdateCoefficients(tempCoeffs);
    setIsEditingCoeffs(false);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full space-y-4"
    >
      {/* Actions Bar */}
      <div className="flex justify-end gap-3 mb-4">
        <Button 
          variant="outline" 
          onClick={handleOpenCoeffs}
          className="bg-white/50 dark:bg-white/5 border-black/10 dark:border-white/10 hover:bg-white/80 dark:hover:bg-white/10 text-gray-800 dark:text-gray-200 gap-2 transition-all duration-300 hover:scale-105 backdrop-blur-sm"
        >
          <Settings2 className="w-4 h-4" />
          تعديل المعاملات
        </Button>
        
        <Button 
          variant="destructive" 
          onClick={onResetGrades}
          className="bg-red-500/10 border border-red-500/20 text-red-600 dark:text-red-400 hover:bg-red-500/20 gap-2 transition-all duration-300 hover:scale-105 backdrop-blur-sm"
        >
          <Trash2 className="w-4 h-4" />
          حذف جميع النقاط
        </Button>
      </div>

      {/* Main Table Card */}
      <div className="w-full overflow-hidden rounded-3xl border border-black/5 dark:border-white/10 bg-white/40 dark:bg-black/40 backdrop-blur-xl shadow-2xl relative z-20 transition-colors duration-300">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-right">
            <thead>
              <tr className="border-b border-black/5 dark:border-white/5 bg-white/40 dark:bg-white/5 text-primary-foreground/80">
                <th className="p-5 text-right min-w-[180px] font-bold text-primary">المادة</th>
                <th className="p-5 text-center w-[100px] font-bold text-secondary">المعامل</th>
                <th className="p-5 text-center font-medium text-gray-600 dark:text-gray-300">الفرض 1</th>
                <th className="p-5 text-center font-medium text-gray-600 dark:text-gray-300">الفرض 2</th>
                <th className="p-5 text-center font-medium text-gray-600 dark:text-gray-300">الفرض 3</th>
                <th className="p-5 text-center font-medium text-gray-600 dark:text-gray-300">الفرض 4</th>
                <th className="p-5 text-center min-w-[100px] font-bold text-black dark:text-white">المعدل</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/5 dark:divide-white/5">
              {subjects.map((subject, idx) => {
                const validGrades = subject.grades.filter(g => g !== '') as number[];
                const average = validGrades.length > 0 
                  ? (validGrades.reduce((a, b) => a + b, 0) / validGrades.length).toFixed(2) 
                  : '-';

                return (
                  <motion.tr 
                    key={subject.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    className="hover:bg-white/50 dark:hover:bg-white/5 transition-all duration-300 group"
                  >
                    <td className="p-5 font-semibold text-gray-800 dark:text-gray-200 flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 text-primary flex items-center justify-center border border-black/5 dark:border-white/10 shadow-inner group-hover:scale-110 transition-transform duration-300">
                        <BookOpen className="w-5 h-5" />
                      </div>
                      <span className="text-base">{subject.name}</span>
                    </td>
                    <td className="p-5 text-center text-gray-600 dark:text-gray-400 font-mono text-base">
                      <span className="px-3 py-1 rounded-lg bg-white/50 dark:bg-white/5 border border-black/5 dark:border-white/5">{subject.coefficient}</span>
                    </td>
                    {[0, 1, 2, 3].map((gradeIdx) => (
                      <td key={gradeIdx} className="p-3">
                        <div className="relative group/input">
                          <Input
                            type="number"
                            min="0"
                            max="20"
                            step="0.25"
                            placeholder="-"
                            value={subject.grades[gradeIdx]}
                            onChange={(e) => onGradeChange(subject.id, gradeIdx, e.target.value)}
                            className={cn(
                              "text-center font-mono h-11 text-lg transition-all duration-300",
                              "bg-white/50 dark:bg-black/20 border-black/10 dark:border-white/10 text-black dark:text-white placeholder:text-gray-400 dark:placeholder:text-white/20",
                              "focus:bg-primary/10 focus:border-primary/50 focus:ring-2 focus:ring-primary/20 focus:scale-105",
                              "hover:bg-white/80 dark:hover:bg-white/5 hover:border-black/20 dark:hover:border-white/20",
                              subject.grades[gradeIdx] !== '' && Number(subject.grades[gradeIdx]) < 10 && "text-red-500 dark:text-red-400 bg-red-500/10 border-red-500/30",
                              subject.grades[gradeIdx] !== '' && Number(subject.grades[gradeIdx]) >= 16 && "text-secondary bg-secondary/10 border-secondary/30 font-bold shadow-[0_0_15px_rgba(6,182,212,0.2)]"
                            )}
                          />
                        </div>
                      </td>
                    ))}
                    <td className="p-5 text-center">
                      <div className={cn(
                        "font-bold font-mono text-lg px-4 py-2 rounded-xl inline-block min-w-[80px] shadow-lg transition-all duration-300",
                        average !== '-' && Number(average) >= 10 ? "bg-gradient-to-br from-primary to-purple-600 text-white" : 
                        average !== '-' ? "bg-red-500/20 text-red-600 dark:text-red-400 border border-red-500/30" : "bg-white/50 dark:bg-white/5 text-gray-500"
                      )}>
                        {average}
                      </div>
                    </td>
                  </motion.tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Coefficients Dialog */}
      <Dialog open={isEditingCoeffs} onOpenChange={setIsEditingCoeffs}>
        <DialogContent className="bg-white dark:bg-[#0f111a] border-black/10 dark:border-white/10 text-black dark:text-white sm:max-w-[425px] max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold flex items-center gap-2">
              <Settings2 className="w-5 h-5 text-primary" />
              تعديل معاملات المواد
            </DialogTitle>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            {subjects.map((subject) => (
              <div key={subject.id} className="grid grid-cols-4 items-center gap-4 bg-black/5 dark:bg-white/5 p-3 rounded-xl border border-black/5 dark:border-white/5">
                <Label htmlFor={subject.id} className="text-right col-span-2 font-medium text-gray-700 dark:text-gray-300">
                  {subject.name}
                </Label>
                <Input
                  id={subject.id}
                  type="number"
                  min="1"
                  value={tempCoeffs[subject.id] || ''}
                  onChange={(e) => setTempCoeffs(prev => ({ ...prev, [subject.id]: Number(e.target.value) }))}
                  className="col-span-2 bg-white dark:bg-black/20 border-black/10 dark:border-white/10 text-center font-mono"
                />
              </div>
            ))}
          </div>
          <DialogFooter className="sticky bottom-0 bg-white dark:bg-[#0f111a] py-2">
            <Button onClick={() => setIsEditingCoeffs(false)} variant="ghost" className="hover:bg-black/5 dark:hover:bg-white/10 hover:text-black dark:hover:text-white">
              إلغاء
            </Button>
            <Button onClick={handleSaveCoeffs} className="bg-primary hover:bg-primary/90 text-white gap-2">
              <Save className="w-4 h-4" />
              حفظ التغييرات
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </motion.div>
  );
};

export default GradeTable;
