import { useState } from 'react';
import { COURSES } from '../data';
import { Award, BookOpen, Clock, Briefcase, Sparkles, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function CourseExplorer() {
  const [selectedCourseId, setSelectedCourseId] = useState<string>('ds');
  const selectedCourse = COURSES.find((c) => c.id === selectedCourseId) || COURSES[0];

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 backdrop-blur-md shadow-sm dark:border-white/5 dark:bg-slate-900/60">
      <div className="text-center mb-8">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-500/10 px-3 py-1 text-xs font-semibold text-indigo-500">
          <BookOpen className="h-3.5 w-3.5" />
          Nossa Grade Técnica
        </span>
        <h3 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
          Encontre o curso ideal para você
        </h3>
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400 max-w-lg mx-auto">
          Explore as carreiras técnicas revolucionárias lecionadas no Colégio Estadual Unidade Polo com foco em alto rendimento profissional.
        </p>
      </div>

      {/* Select buttons for Courses */}
      <div className="flex flex-wrap justify-center gap-2.5 mb-8">
        {COURSES.map((course) => (
          <button
            key={course.id}
            onClick={() => setSelectedCourseId(course.id)}
            className={`cursor-pointer flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-all ${
              selectedCourseId === course.id
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/25 scale-[1.02]'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800/50 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white hover:scale-[1.01]'
            }`}
          >
            {course.id === 'ia' ? <Sparkles className="h-4.5 w-4.5" /> : <Award className="h-4.5 w-4.5" />}
            <span>{course.name}</span>
          </button>
        ))}
      </div>

      {/* Dynamic Course Description Card with Grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={selectedCourseId}
          initial={{ opacity: 0, y: 15, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -15, scale: 0.98 }}
          transition={{
            type: 'spring',
            stiffness: 300,
            damping: 26,
            mass: 0.8
          }}
          className="grid gap-6 md:grid-cols-5"
        >
          {/* Core details column */}
          <div className="md:col-span-3 space-y-4">
            <div className="rounded-xl bg-slate-50 p-5 border border-slate-100 dark:bg-slate-950/40 dark:border-transparent">
              <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                Sobre o Curso
              </h4>
              <p className="text-sm leading-relaxed text-slate-650 dark:text-slate-300">
                {selectedCourse.description}
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-200 bg-slate-50/50 p-4 dark:border-white/5 dark:bg-slate-950/20">
                <div className="flex items-center gap-2 text-indigo-550 dark:text-indigo-400">
                  <Clock className="h-4.5 w-4.5" />
                  <span className="text-xs font-bold uppercase tracking-wider">Duração</span>
                </div>
                <p className="mt-1 text-sm font-medium text-slate-800 dark:text-white">
                  {selectedCourse.duration}
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50/50 p-4 dark:border-white/5 dark:bg-slate-950/20">
                <div className="flex items-center gap-2 text-indigo-550 dark:text-indigo-400">
                  <Briefcase className="h-4.5 w-4.5" />
                  <span className="text-xs font-bold uppercase tracking-wider">Atuação no Mercado</span>
                </div>
                <p className="mt-1 text-sm font-medium text-slate-800 dark:text-white">
                  {selectedCourse.careerPath}
                </p>
              </div>
            </div>
          </div>

          {/* Modules/Content schedule */}
          <div className="md:col-span-2 rounded-xl bg-slate-50 border border-slate-200 p-5 dark:bg-slate-950/30 dark:border-white/5">
            <h4 className="text-sm font-bold text-slate-550 dark:text-slate-400 uppercase tracking-widest mb-4">
              Módulos de Aprendizado
            </h4>
            <ul className="space-y-3.5">
              {selectedCourse.modules.map((moduleName, idx) => (
                <li key={idx} className="flex gap-3 items-start">
                  <CheckCircle className="h-5 w-5 text-emerald-500 shrink-0 mt-0.5" />
                  <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
                    {moduleName}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
