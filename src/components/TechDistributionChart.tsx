import React, { useMemo } from 'react';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip, Legend } from 'recharts';
import { PROJECTS } from '../data';
import { Code, BookOpen, Layers } from 'lucide-react';

interface TechData {
  name: string;
  count: number;
  percentage: number;
  color: string;
}

const CATEGORY_MAP: Record<string, { label: string; color: string }> = {
  js: { label: 'JavaScript', color: '#f59e0b' }, // Amber/Yellow
  html: { label: 'HTML & CSS', color: '#14b8a6' }, // Teal
  expo: { label: 'React Native', color: '#3b82f6' }, // Blue
  google_ai_studio: { label: 'Google AI Studio', color: '#ec4899' }, // Pink
  gamma: { label: 'Gamma / Negócios', color: '#10b981' }, // Emerald
  python: { label: 'Python', color: '#6366f1' }, // Indigo
  json: { label: 'JSON / Estrutura', color: '#8b5cf6' }, // Violet
  notebooklm: { label: 'NotebookLM / IA', color: '#a855f7' }, // Purple
};

export default function TechDistributionChart() {
  const chartData = useMemo(() => {
    const counts: Record<string, number> = {};
    let total = 0;

    // Count projects for each category
    PROJECTS.forEach((proj) => {
      const cat = proj.category || 'js';
      counts[cat] = (counts[cat] || 0) + 1;
      total++;
    });

    // Format for Recharts
    const data: TechData[] = Object.entries(counts).map(([key, count]) => {
      const config = CATEGORY_MAP[key] || { label: key.toUpperCase(), color: '#64748b' };
      return {
        name: config.label,
        count,
        percentage: Math.round((count / total) * 100),
        color: config.color,
      };
    });

    // Sort descending by percentage
    return data.sort((a, b) => b.count - a.count);
  }, []);

  return (
    <div className="mt-12 rounded-2xl border border-slate-200 bg-white/60 p-6 backdrop-blur-sm dark:border-white/5 dark:bg-slate-900/40">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-semibold text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-400">
            <Layers className="h-3.5 w-3.5" />
            Estatísticas de Aprendizado
          </span>
          <h4 className="mt-2 text-lg font-bold text-slate-900 dark:text-white">
            Distribuição de Tecnologias & Ferramentas
          </h4>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Análise percentual com base nos {PROJECTS.length} projetos e exercícios desenvolvidos.
          </p>
        </div>

        {/* Legend Grid for Mobile/Desktop */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 md:max-w-md">
          {chartData.slice(0, 4).map((tech) => (
            <div key={tech.name} className="flex items-center gap-2 px-2.5 py-1 rounded-lg bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-white/5">
              <span className="h-2 w-2 rounded-full shrink-0" style={{ backgroundColor: tech.color }} />
              <div className="flex flex-col">
                <span className="text-[10px] font-medium text-slate-400 truncate max-w-[80px]">{tech.name}</span>
                <span className="text-xs font-bold text-slate-700 dark:text-slate-200">{tech.percentage}%</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-5 gap-6 items-center">
        {/* Left column: Chart */}
        <div className="md:col-span-2 flex justify-center h-48 md:h-56">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={3}
                dataKey="count"
              >
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                content={({ active, payload }) => {
                  if (active && payload && payload.length) {
                    const data = payload[0].payload as TechData;
                    return (
                      <div className="rounded-xl border border-slate-200 bg-white/95 p-3 shadow-lg dark:border-white/5 dark:bg-slate-900/95 backdrop-blur-sm">
                        <p className="text-xs font-bold text-slate-900 dark:text-white">{data.name}</p>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                          {data.count} {data.count === 1 ? 'projeto' : 'projetos'} ({data.percentage}%)
                        </p>
                      </div>
                    );
                  }
                  return null;
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Right column: Progress Bar breakdown list */}
        <div className="md:col-span-3 space-y-3">
          <span className="text-xs font-semibold text-slate-400 dark:text-slate-500 block uppercase tracking-wider mb-1">
            Matriz de Competências
          </span>
          <div className="grid sm:grid-cols-2 gap-x-6 gap-y-3">
            {chartData.map((tech) => (
              <div key={tech.name} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full shrink-0" style={{ backgroundColor: tech.color }} />
                    {tech.name}
                  </span>
                  <span className="font-bold text-slate-500 dark:text-slate-400">{tech.count} ({tech.percentage}%)</span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-1000"
                    style={{
                      width: `${tech.percentage}%`,
                      backgroundColor: tech.color,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
