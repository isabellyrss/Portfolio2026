import { Sun, Moon } from 'lucide-react';
import SchoolLogo from './SchoolLogo';

interface NavbarProps {
  currentScreen: 'institucional' | 'portfolio';
  onNavigate: (screen: 'institucional' | 'portfolio') => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

export default function Navbar({ currentScreen, onNavigate, theme, onToggleTheme }: NavbarProps) {
  return (
    <nav className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/90 backdrop-blur-md transition-all duration-300 dark:border-white/5 dark:bg-slate-950/80">
      <div className="mx-auto flex flex-col gap-4 sm:flex-row sm:gap-0 sm:items-center justify-between px-4 py-4 sm:py-3 sm:px-6 lg:px-8">
        
        {/* Left Side: School Branding */}
        <div className="flex items-center gap-3.5 sm:gap-3">
          <SchoolLogo variant="icon" size="md" className="shrink-0" />
          <div>
            <h1 className="text-sm font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-base">
              Colégio Estadual Unidade Polo
            </h1>
            <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400 sm:text-xs">
              Arapongas - Paraná
            </p>
          </div>
        </div>

        {/* Center/Right: Navigation Tabs & External Info */}
        <div className="flex items-center justify-center gap-3 sm:gap-4">
          <button
            onClick={() => onNavigate('institucional')}
            className={`cursor-pointer rounded-lg px-2.5 py-1.5 text-xs font-bold uppercase tracking-wider transition-all duration-200 sm:px-4 sm:text-sm ${
              currentScreen === 'institucional'
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/15'
                : 'text-slate-500 hover:bg-slate-105 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800/50 dark:hover:text-white'
            }`}
          >
            Escola
          </button>
          
          <button
            onClick={() => onNavigate('portfolio')}
            className={`cursor-pointer rounded-lg px-2.5 py-1.5 text-xs font-bold uppercase tracking-wider transition-all duration-200 sm:px-4 sm:text-sm ${
              currentScreen === 'portfolio'
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/15'
                : 'text-slate-500 hover:bg-slate-105 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800/50 dark:hover:text-white'
            }`}
          >
            Meu Portfólio
          </button>

          {/* Theme Toggler */}
          <button
            onClick={onToggleTheme}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-600 transition-all hover:bg-slate-100 dark:border-white/5 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
            title="Alternar Tema"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4 text-indigo-600" />}
          </button>
        </div>
        
      </div>
    </nav>
  );
}
