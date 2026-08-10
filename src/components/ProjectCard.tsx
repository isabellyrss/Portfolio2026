import React from 'react';
import { motion } from 'motion/react';
import { Project } from '../types';
import { ExternalLink, Code, Smartphone, FileCode, Presentation, Sparkles, BookOpen, Copy, Check } from 'lucide-react';

interface ProjectCardProps {
  key?: number | string;
  project: Project;
  onOpenQrCode: (url: string, title: string) => void;
  index?: number;
  viewMode?: 'grid' | 'list';
}

export default function ProjectCard({ project, onOpenQrCode, index = 0, viewMode = 'grid' }: ProjectCardProps) {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = async (e: React.MouseEvent) => {
    e.preventDefault();
    try {
      await navigator.clipboard.writeText(project.link);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Falha ao copiar link: ', err);
    }
  };

  const getCategoryConfig = (category: string) => {
    switch (category) {
      case 'gamma':
        return {
          label: 'Apresentação Gamma',
          glow: 'group-hover:border-indigo-500/40',
          badge: 'bg-indigo-50 text-indigo-700 border border-indigo-200 dark:bg-indigo-500/10 dark:text-indigo-400 dark:border-indigo-500/20',
          gradient: 'from-indigo-500/10 via-purple-500/5 to-transparent dark:from-indigo-500/15 dark:via-purple-950/20 dark:to-transparent',
          icon: <Presentation className="h-4 w-4" />
        };
      case 'js':
        return {
          label: 'Código JavaScript',
          glow: 'group-hover:border-amber-500/40',
          badge: 'bg-amber-50 text-amber-700 border border-amber-200 dark:bg-amber-500/10 dark:text-amber-400 dark:border-amber-500/20',
          gradient: 'from-amber-500/10 via-orange-500/5 to-transparent dark:from-amber-500/15 dark:via-orange-950/20 dark:to-transparent',
          icon: <Code className="h-4 w-4" />
        };
      case 'html':
        return {
          label: 'Página Web HTML',
          glow: 'group-hover:border-emerald-505/40',
          badge: 'bg-emerald-50 text-emerald-700 border border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-500/20',
          gradient: 'from-emerald-500/10 via-teal-500/5 to-transparent dark:from-emerald-500/15 dark:via-teal-950/20 dark:to-transparent',
          icon: <FileCode className="h-4 w-4" />
        };
      case 'json':
        return {
          label: 'Estruturação JSON',
          glow: 'group-hover:border-blue-500/40',
          badge: 'bg-blue-50 text-blue-700 border border-blue-200 dark:bg-blue-500/10 dark:text-blue-400 dark:border-blue-500/20',
          gradient: 'from-blue-500/10 via-cyan-500/5 to-transparent dark:from-blue-500/15 dark:via-blue-950/20 dark:to-transparent',
          icon: <BookOpen className="h-4 w-4" />
        };
      case 'expo':
        return {
          label: 'Mobile Expo Snack',
          glow: 'group-hover:border-rose-500/40',
          badge: 'bg-rose-50 text-rose-700 border border-rose-200 dark:bg-rose-500/10 dark:text-rose-400 dark:border-rose-500/20',
          gradient: 'from-rose-500/10 via-pink-500/5 to-transparent dark:from-rose-500/15 dark:via-rose-950/20 dark:to-transparent',
          icon: <Smartphone className="h-4 w-4" />
        };
      case 'notebooklm':
        return {
          label: 'Notebook LM / IA',
          glow: 'group-hover:border-indigo-500/40',
          badge: 'bg-indigo-50 text-indigo-700 border border-indigo-200 dark:bg-indigo-500/10 dark:text-indigo-400 dark:border-indigo-500/20',
          gradient: 'from-indigo-500/10 via-blue-500/5 to-transparent dark:from-indigo-500/15 dark:via-indigo-950/20 dark:to-transparent',
          icon: <Sparkles className="h-4 w-4" />
        };
      case 'python':
        return {
          label: 'Script Python',
          glow: 'group-hover:border-teal-500/40',
          badge: 'bg-teal-50 text-teal-700 border border-teal-200 dark:bg-teal-500/10 dark:text-teal-400 dark:border-teal-500/20',
          gradient: 'from-teal-500/10 via-emerald-500/5 to-transparent dark:from-teal-500/15 dark:via-teal-950/20 dark:to-transparent',
          icon: <Code className="h-4 w-4" />
        };
      case 'google_ai_studio':
        return {
          label: 'Google AI Studio',
          glow: 'group-hover:border-violet-500/40',
          badge: 'bg-violet-50 text-violet-700 border border-violet-200 dark:bg-violet-500/10 dark:text-violet-400 dark:border-violet-500/20',
          gradient: 'from-violet-500/10 via-fuchsia-500/5 to-transparent dark:from-violet-500/15 dark:via-violet-950/20 dark:to-transparent',
          icon: <Sparkles className="h-4 w-4 text-violet-600 dark:text-violet-400" />
        };
      default:
        return {
          label: 'Projeto',
          glow: 'group-hover:border-slate-500/40',
          badge: 'bg-slate-100 text-slate-700 border border-slate-200 dark:bg-slate-500/10 dark:text-slate-400 dark:border-slate-500/20',
          gradient: 'from-slate-500/10 via-zinc-500/5 to-transparent dark:from-slate-500/15 dark:via-slate-950/20 dark:to-transparent',
          icon: <Code className="h-4 w-4" />
        };
    }
  };

  const config = getCategoryConfig(project.category);

  if (viewMode === 'list') {
    return (
      <motion.div
        layout
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 12 }}
        transition={{
          duration: 0.35,
          ease: [0.215, 0.61, 0.355, 1],
          delay: index * 0.03
        }}
        whileHover={{ y: -2, transition: { duration: 0.15, ease: 'easeOut' } }}
        className={`group relative flex flex-col md:flex-row md:items-center justify-between gap-4 overflow-hidden rounded-xl border border-slate-200 bg-white p-4 backdrop-blur-sm shadow-sm transition-all duration-200 hover:shadow-md dark:border-white/5 dark:bg-slate-900/50 dark:hover:shadow-slate-950/40 ${config.glow}`}
      >
        {/* Dynamic Background subtle gradient */}
        <div className={`absolute inset-0 bg-gradient-to-br ${config.gradient} opacity-0 group-hover:opacity-100 transition-all duration-500 ease-out pointer-events-none`} />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center gap-4 flex-1">
          {/* Category Badge */}
          <div className="shrink-0">
            <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${config.badge}`}>
              {config.icon}
              <span>{config.label}</span>
            </span>
          </div>

          {/* Title & Description */}
          <div className="flex-1 min-w-0">
            <h3 className="text-sm font-bold text-slate-900 group-hover:text-indigo-600 dark:text-white dark:group-hover:text-indigo-400 transition-colors">
              {project.title}
            </h3>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 line-clamp-2 md:line-clamp-1">
              {project.description}
            </p>
          </div>
        </div>

        {/* Actions */}
        <div className="relative z-10 flex flex-wrap items-center gap-2 pt-3 md:pt-0 border-t md:border-t-0 border-slate-100 dark:border-white/5 shrink-0">
          {/* QR Code trigger (only for Expo Snacks if provided) */}
          {project.qrCodeData && (
            <button
              onClick={() => onOpenQrCode(project.qrCodeData!, project.title)}
              className="cursor-pointer flex items-center justify-center gap-1.5 rounded-lg border border-indigo-500/30 bg-indigo-500/5 px-2.5 py-1 text-xs font-bold text-indigo-400 hover:bg-indigo-600 hover:text-white transition-all duration-200"
            >
              <span>QR Code</span>
            </button>
          )}

          {/* Copy Link Action Button */}
          <button
            onClick={handleCopy}
            className={`cursor-pointer flex items-center justify-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-bold transition-all duration-200 ${
              copied
                ? 'bg-emerald-50 text-emerald-700 border-emerald-300 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-500/30 shadow-sm'
                : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-white/5 dark:bg-slate-900/60 dark:text-slate-300 dark:hover:bg-slate-800'
            }`}
            title="Copiar link do projeto"
          >
            {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            <span>{copied ? 'Copiado!' : 'Copiar link'}</span>
          </button>

          {/* Primary/Main Action Button */}
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-1.5 rounded-lg px-3 py-1 text-xs font-bold bg-indigo-600 text-white shadow-md shadow-indigo-600/10 hover:bg-indigo-500 transition-all duration-200"
          >
            {project.isCodeLink ? <Code className="h-3.5 w-3.5" /> : <ExternalLink className="h-3.5 w-3.5" />}
            <span>{project.isCodeLink ? 'Ver Código' : 'Acessar'}</span>
          </a>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 16 }}
      transition={{
        duration: 0.45,
        ease: [0.215, 0.61, 0.355, 1],
        delay: index * 0.05
      }}
      whileHover={{ y: -5, scale: 1.05, transition: { duration: 0.2, ease: 'easeOut' } }}
      className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 backdrop-blur-sm shadow-sm transition-all duration-300 hover:scale-105 hover:shadow-xl dark:border-white/5 dark:bg-slate-900/50 dark:hover:shadow-slate-950/60 ${config.glow}`}
    >
      {/* Dynamic Background subtle gradient */}
      <div className={`absolute inset-0 bg-gradient-to-br ${config.gradient} opacity-0 group-hover:opacity-100 scale-95 group-hover:scale-100 transition-all duration-500 ease-out pointer-events-none`} />

      <div>
        {/* Top category bar */}
        <div className="flex items-center justify-between mb-4">
          <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${config.badge}`}>
            {config.icon}
            <span>{config.label}</span>
          </span>
        </div>

        {/* Title */}
        <h3 className="text-base font-bold text-slate-900 group-hover:text-indigo-600 dark:text-white dark:group-hover:text-indigo-400 transition-colors">
          {project.title}
        </h3>

        {/* Description */}
        <p className="mt-2 text-xs leading-relaxed text-slate-500 dark:text-slate-400 line-clamp-3">
          {project.description}
        </p>
      </div>

      {/* Actions */}
      <div className="mt-6 flex flex-wrap gap-2 pt-4 border-t border-slate-100 dark:border-white/5">
        
        {/* QR Code trigger (only for Expo Snacks if provided) */}
        {project.qrCodeData && (
          <button
            onClick={() => onOpenQrCode(project.qrCodeData!, project.title)}
            className="cursor-pointer flex items-center justify-center gap-1.5 rounded-lg border border-indigo-500/30 bg-indigo-500/5 px-3 py-1.5 text-xs font-bold text-indigo-400 hover:bg-indigo-600 hover:text-white transition-all duration-200"
          >
            <span>QR Code</span>
          </button>
        )}

        {/* Copy Link Action Button */}
        <button
          onClick={handleCopy}
          className={`cursor-pointer flex items-center justify-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-bold transition-all duration-200 ${
            copied
              ? 'bg-emerald-50 text-emerald-700 border-emerald-300 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-500/30 shadow-sm'
              : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-white/5 dark:bg-slate-900/60 dark:text-slate-300 dark:hover:bg-slate-800'
          }`}
          title="Copiar link do projeto"
        >
          {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
          <span>{copied ? 'Copiado!' : 'Copiar link'}</span>
        </button>

        {/* Primary/Main Action Button */}
        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 flex items-center justify-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-bold bg-indigo-600 text-white shadow-md shadow-indigo-600/10 hover:bg-indigo-500 transition-all duration-200"
        >
          {project.isCodeLink ? <Code className="h-3.5 w-3.5" /> : <ExternalLink className="h-3.5 w-3.5" />}
          <span>{project.isCodeLink ? 'Ver Código' : 'Acessar'}</span>
        </a>
      </div>
    </motion.div>
  );
}
