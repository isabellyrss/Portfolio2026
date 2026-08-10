import { Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="mt-16 pb-12 pt-6 flex justify-center" id="global-footer">
      <div className="inline-flex flex-wrap items-center justify-center gap-1.5 rounded-full bg-slate-100/80 px-4 py-1.5 text-xs font-bold text-slate-700 dark:bg-slate-950/60 dark:text-slate-300">
        <span>Desenvolvido por</span>
        <span className="font-extrabold text-indigo-650 dark:text-indigo-400">Isabelly Ramos dos Santos</span>
        <span>com a ajuda do</span>
        <span className="font-extrabold text-indigo-650 dark:text-indigo-400">Google AI Studio.</span>
        <Heart className="h-3.5 w-3.5 text-rose-500 fill-rose-500 animate-pulse" />
      </div>
    </footer>
  );
}
