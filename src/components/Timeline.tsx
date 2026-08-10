import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Code, 
  Database, 
  Smartphone, 
  Cpu, 
  BookOpen, 
  TrendingUp, 
  ChevronRight, 
  Rocket 
} from 'lucide-react';

interface TimelineItem {
  year: string;
  title: string;
  subtitle: string;
  description: string;
  icon: React.ElementType;
  color: string;
  bgColor: string;
  textColor: string;
  borderColor: string;
  technologies: string[];
  keyCompetencies: string[];
}

const TIMELINE_DATA: TimelineItem[] = [
  {
    year: '1º Ano',
    title: 'Fundamentos & Lógica de Programação',
    subtitle: 'A base da ciência de computação e estruturação web',
    description: 'Iniciação no universo do desenvolvimento com foco total em algoritmo, raciocínio lógico estruturado e criação das primeiras páginas estáticas de internet.',
    icon: Code,
    color: 'from-amber-500 to-orange-500',
    bgColor: 'bg-amber-50 dark:bg-amber-500/10',
    textColor: 'text-amber-700 dark:text-amber-400',
    borderColor: 'border-amber-200 dark:border-amber-500/20',
    technologies: ['HTML5', 'CSS3', 'Lógica com JS', 'Algoritmos', 'Lógica de Loops', 'Vetores'],
    keyCompetencies: ['Pensamento Computacional', 'Estruturas de Controle', 'Estilização de Layouts']
  },
  {
    year: '2º Ano',
    title: 'Sistemas Web & APIs Integradas',
    subtitle: 'Comunicação cliente-servidor e bancos de dados',
    description: 'Aprofundamento na criação de aplicações dinâmicas. Integração de interfaces com backend através de arquivos JSON, desenvolvimento de APIs REST e manipulação de fluxos complexos de dados.',
    icon: Database,
    color: 'from-indigo-500 to-blue-500',
    bgColor: 'bg-indigo-50 dark:bg-indigo-500/10',
    textColor: 'text-indigo-700 dark:text-indigo-400',
    borderColor: 'border-indigo-200 dark:border-indigo-500/20',
    technologies: ['JavaScript ES6+', 'React JS', 'JSON Dinâmico', 'APIs REST', 'SQL Server', 'Controle de Fluxo'],
    keyCompetencies: ['Gerenciamento de Estado', 'Manipulação do DOM', 'Persistência de Dados']
  },
  {
    year: '3º Ano',
    title: 'Especialização Mobile, IA & Negócios',
    subtitle: 'Inovação aplicada e preparação para o mercado',
    description: 'Fase de consolidação profissional. Criação de aplicativos híbridos móveis, implementação de inteligência artificial de ponta e modelagem de negócios/startups reais.',
    icon: Smartphone,
    color: 'from-teal-500 to-emerald-500',
    bgColor: 'bg-teal-50 dark:bg-teal-500/10',
    textColor: 'text-teal-700 dark:text-teal-400',
    borderColor: 'border-teal-200 dark:border-teal-500/20',
    technologies: ['React Native', 'Expo SDK', 'Google AI Studio', 'Prompt Engineering', 'Modelagem de Negócios (Gamma)', 'Metodologias Ágeis'],
    keyCompetencies: ['Desenvolvimento Híbrido', 'Integração de Modelos IA', 'Apresentação de Soluções']
  }
];

export default function Timeline() {
  const [activeYear, setActiveYear] = useState<number>(2); // Default to 3rd year (index 2) as current progress

  return (
    <div className="mt-12 rounded-2xl border border-slate-200 bg-white/60 p-6 backdrop-blur-sm dark:border-white/5 dark:bg-slate-900/40">
      
      {/* Header and Introduction */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-semibold text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-400">
            <BookOpen className="h-3.5 w-3.5" />
            Evolução Curricular
          </span>
          <h4 className="mt-2 text-lg font-bold text-slate-900 dark:text-white">
            Linha do Tempo de Aprendizado
          </h4>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            A jornada de formação técnica e as competências adquiridas ao longo do Ensino Médio integrado.
          </p>
        </div>

        {/* Quick Year Selector buttons */}
        <div className="flex rounded-xl bg-slate-100 p-1 dark:bg-slate-800/60 max-w-fit">
          {TIMELINE_DATA.map((item, idx) => (
            <button
              key={item.year}
              onClick={() => setActiveYear(idx)}
              className={`cursor-pointer rounded-lg px-3.5 py-1.5 text-xs font-bold transition-all ${
                activeYear === idx
                  ? 'bg-white text-indigo-600 shadow-sm dark:bg-slate-700 dark:text-white'
                  : 'text-slate-500 hover:text-slate-800 dark:text-slate-450 dark:hover:text-slate-200'
              }`}
            >
              {item.year}
            </button>
          ))}
        </div>
      </div>

      {/* Main Timeline Grid */}
      <div className="grid lg:grid-cols-12 gap-8 items-start relative">
        
        {/* Left Side: Staggered Timeline View (Clickable Nodes) */}
        <div className="lg:col-span-5 space-y-6 relative pl-6 lg:pl-8">
          
          {/* Vertical Connection Line */}
          <div className="absolute left-2.5 lg:left-3.5 top-2 bottom-2 w-0.5 bg-slate-200 dark:bg-slate-800" />
          
          {/* Dynamic Active Progress Line */}
          <div 
            className="absolute left-2.5 lg:left-3.5 top-2 w-0.5 bg-gradient-to-b from-amber-500 via-indigo-500 to-teal-500 transition-all duration-500 origin-top"
            style={{ 
              height: activeYear === 0 ? '15%' : activeYear === 1 ? '55%' : '95%' 
            }}
          />

          {TIMELINE_DATA.map((item, idx) => {
            const IconComponent = item.icon;
            const isSelected = activeYear === idx;

            return (
              <div 
                key={item.year}
                onClick={() => setActiveYear(idx)}
                className={`relative flex items-start gap-4 p-4 rounded-xl border transition-all duration-300 cursor-pointer ${
                  isSelected 
                    ? 'bg-white shadow-md border-slate-200 dark:bg-slate-900/60 dark:border-white/10 scale-[1.01]' 
                    : 'bg-transparent border-transparent hover:bg-slate-50/50 dark:hover:bg-slate-900/20'
                }`}
              >
                {/* Node Dot / Icon */}
                <div 
                  className={`absolute -left-[27px] lg:-left-[31px] flex h-7 w-7 items-center justify-center rounded-full border-4 border-slate-50 bg-white transition-all duration-300 dark:border-slate-900 ${
                    isSelected 
                      ? 'bg-gradient-to-r from-indigo-500 to-teal-400 text-white scale-110 shadow-md' 
                      : 'bg-slate-200 text-slate-500 dark:bg-slate-800'
                  }`}
                >
                  <IconComponent className="h-3 w-3" />
                </div>

                {/* Content */}
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className={`text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-md ${item.bgColor} ${item.textColor} ${item.borderColor}`}>
                      {item.year}
                    </span>
                    {idx === 2 && (
                      <span className="flex items-center gap-0.5 text-[9px] font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-500/10 dark:text-emerald-400 px-1.5 py-0.5 rounded-md">
                        <Rocket className="h-2.5 w-2.5" />
                        Atual
                      </span>
                    )}
                  </div>
                  <h5 className="text-sm font-bold text-slate-800 dark:text-white leading-snug">
                    {item.title}
                  </h5>
                  <p className="text-xs text-slate-450 dark:text-slate-400 truncate max-w-[280px]">
                    {item.subtitle}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right Side: Year Showcase Card with details & tech chips */}
        <div className="lg:col-span-7">
          <motion.div
            key={activeYear}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-white/5 dark:bg-slate-900/60 h-full flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className={`inline-flex rounded-full px-3 py-1 text-xs font-black uppercase tracking-widest ${TIMELINE_DATA[activeYear].bgColor} ${TIMELINE_DATA[activeYear].textColor} ${TIMELINE_DATA[activeYear].borderColor}`}>
                  Foco do {TIMELINE_DATA[activeYear].year}
                </span>
                <span className="text-xs font-mono text-slate-400 dark:text-slate-500">
                  Etapa {activeYear + 1} de 3
                </span>
              </div>

              <div>
                <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                  {TIMELINE_DATA[activeYear].title}
                </h3>
                <p className="text-xs text-indigo-600 dark:text-indigo-400 font-semibold mt-1">
                  {TIMELINE_DATA[activeYear].subtitle}
                </p>
              </div>

              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {TIMELINE_DATA[activeYear].description}
              </p>

              {/* Technologies list */}
              <div className="space-y-2 pt-2">
                <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block">
                  Tecnologias & Ferramentas Chave
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {TIMELINE_DATA[activeYear].technologies.map((tech) => (
                    <span 
                      key={tech} 
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium bg-slate-50 text-slate-650 border border-slate-100 dark:bg-slate-800/40 dark:text-slate-300 dark:border-white/5"
                    >
                      <span className={`h-1.5 w-1.5 rounded-full bg-gradient-to-r ${TIMELINE_DATA[activeYear].color}`} />
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Key Competencies checklist */}
              <div className="space-y-2 pt-2">
                <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block">
                  Competências Consolidadas
                </span>
                <div className="grid sm:grid-cols-3 gap-2">
                  {TIMELINE_DATA[activeYear].keyCompetencies.map((comp) => (
                    <div 
                      key={comp} 
                      className="flex items-center gap-1.5 px-2 py-1.5 rounded-lg bg-indigo-50/20 border border-indigo-150/10 dark:bg-indigo-500/5 dark:border-indigo-500/5"
                    >
                      <ChevronRight className="h-3 w-3 text-indigo-500 shrink-0" />
                      <span className="text-[10px] font-semibold text-slate-700 dark:text-slate-300 truncate">
                        {comp}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom mini-milestone indicators */}
            <div className="mt-6 pt-4 border-t border-slate-100 dark:border-white/5 flex items-center justify-between text-xs text-slate-450 dark:text-slate-550">
              <div className="flex items-center gap-1.5 font-medium">
                <TrendingUp className="h-4 w-4 text-emerald-500" />
                <span>Evolução contínua em Arapongas</span>
              </div>
              <button 
                onClick={() => {
                  setActiveYear((prev) => (prev + 1) % TIMELINE_DATA.length);
                }}
                className="hover:text-indigo-600 dark:hover:text-indigo-400 font-bold transition-all flex items-center gap-1"
              >
                Ver Próxima Etapa
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
