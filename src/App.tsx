import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Navbar from './components/Navbar';
import SchoolLogo from './components/SchoolLogo';
import CourseExplorer from './components/CourseExplorer';
import Timeline from './components/Timeline';
import ProjectCard from './components/ProjectCard';
import ProjectCardSkeleton from './components/ProjectCardSkeleton';
import TechDistributionChart from './components/TechDistributionChart';
import QrCodeModal from './components/QrCodeModal';
import SchoolMap from './components/SchoolMap';
import ScrollFadeIn from './components/ScrollFadeIn';
import Footer from './components/Footer';
import { PROJECTS } from './data';
import { Project } from './types';
import {
  GraduationCap,
  Linkedin,
  ExternalLink,
  Search,
  BookOpen,
  ArrowRight,
  ArrowUp,
  Smartphone,
  Sparkles,
  FileCode,
  Lightbulb,
  Award,
  ChevronRight,
  MessageSquareCode,
  MessageCircle,
  X,
  Info,
  Share2,
  LayoutGrid,
  List
} from 'lucide-react';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 15 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      ease: [0.215, 0.610, 0.355, 1.000]
    }
  }
};

function AnimatedCounter({ value }: { value: number }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = value;
    if (start === end) return;

    const totalDuration = 1000; // ms
    const incrementTime = Math.max(Math.floor(totalDuration / end), 15);

    const timer = setInterval(() => {
      start += 1;
      setCount(start);
      if (start >= end) {
        clearInterval(timer);
      }
    }, incrementTime);

    return () => clearInterval(timer);
  }, [value]);

  return <span className="font-extrabold">{count}</span>;
}

const CATEGORY_DETAILS: Record<string, {
  title: string;
  subtitle: string;
  desc: string;
  iconName: string;
  badgeClass: string;
  borderClass: string;
  bgClass: string;
}> = {
  all: {
    title: 'Visão Geral do Portfólio',
    subtitle: 'Navegação Unificada',
    desc: 'Visão unificada de toda a minha jornada prática de desenvolvimento. Inclui apresentações interativas, exercícios estruturados de lógica, design de interfaces web modernas e integrações avançadas com Inteligência Artificial.',
    iconName: 'LayoutGrid',
    badgeClass: 'bg-slate-100 text-slate-800 dark:bg-slate-900 dark:text-slate-200 border-slate-200 dark:border-slate-800',
    borderClass: 'border-slate-200 dark:border-white/5',
    bgClass: 'bg-slate-50/50 dark:bg-slate-900/10'
  },
  gamma: {
    title: 'Apresentações & Pitching (Gamma)',
    subtitle: 'Design de Slides de Alta Performance',
    desc: 'A Gamma App é uma plataforma inovadora baseada em Inteligência Artificial que permite a criação instantânea de apresentações de slides, documentos e páginas web extremamente visuais e estruturadas. Ideal para criar pitches acadêmicos e corporativos com design premium.',
    iconName: 'BookOpen',
    badgeClass: 'bg-indigo-50 text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-400 border-indigo-200 dark:border-indigo-500/20',
    borderClass: 'border-indigo-200/50 dark:border-indigo-500/10',
    bgClass: 'bg-indigo-50/20 dark:bg-indigo-950/5'
  },
  js: {
    title: 'JavaScript Interativo',
    subtitle: 'Lógica e Dinâmica Web de Alto Nível',
    desc: 'Projetos e utilitários programados em JavaScript puro (Vanilla JS). Focado na manipulação dinâmica de elementos da tela (DOM), controle de fluxos assíncronos, gerenciamento avançado de estado no front-end e interatividade rica.',
    iconName: 'FileCode',
    badgeClass: 'bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400 border-amber-200 dark:border-amber-500/20',
    borderClass: 'border-amber-200/50 dark:border-amber-500/10',
    bgClass: 'bg-amber-50/20 dark:bg-amber-950/5'
  },
  html: {
    title: 'HTML5 & CSS3 Resilientes',
    subtitle: 'A Fundamentação do Design de Interfaces',
    desc: 'Estruturação de documentos semânticos e estilização moderna usando CSS nativo e utilitários como Tailwind CSS. Foco total em design responsivo para smartphones e desktops, acessibilidade (a11y) e layouts fluidos e consistentes.',
    iconName: 'FileCode',
    badgeClass: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-450 border-emerald-200 dark:border-emerald-500/20',
    borderClass: 'border-emerald-200/50 dark:border-emerald-500/10',
    bgClass: 'bg-emerald-50/20 dark:bg-emerald-950/5'
  },
  json: {
    title: 'Estruturação de Dados JSON',
    subtitle: 'Sincronização e Modelagem Segura',
    desc: 'O formato JSON (JavaScript Object Notation) é o padrão de excelência de transferência de dados em APIs modernas. Meus exercícios e projetos praticam a modelagem consistente de dados, leitura e escrita de schemas, e armazenamento ágil.',
    iconName: 'BookOpen',
    badgeClass: 'bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-400 border-blue-200 dark:border-blue-500/20',
    borderClass: 'border-blue-200/50 dark:border-blue-500/10',
    bgClass: 'bg-blue-50/20 dark:bg-blue-950/5'
  },
  expo: {
    title: 'Desenvolvimento Mobile com Expo',
    subtitle: 'Aplicativos Nativos Multiplataforma',
    desc: 'O Expo é um ecossistema completo e poderoso sobre o React Native para compilação e teste de apps Android e iOS nativos. Projetos focados em design mobile, controle de estados, transições de tela e usabilidade otimizada para toque.',
    iconName: 'Smartphone',
    badgeClass: 'bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-400 border-rose-200 dark:border-rose-500/20',
    borderClass: 'border-rose-200/50 dark:border-rose-500/10',
    bgClass: 'bg-rose-50/20 dark:bg-rose-950/5'
  },
  notebooklm: {
    title: 'Pesquisa Assistida (NotebookLM)',
    subtitle: 'Análise Avançada e Organização de Conteúdo',
    desc: 'NotebookLM é o assistente virtual revolucionário de anotações do Google alimentado pelo Gemini. Utilizado para analisar documentos de aula, sintetizar roteiros complexos e estruturar ideias de estudo gerando sumários ricos automaticamente.',
    iconName: 'Sparkles',
    badgeClass: 'bg-purple-50 text-purple-700 dark:bg-purple-500/10 dark:text-purple-400 border-purple-200 dark:border-purple-500/20',
    borderClass: 'border-purple-200/50 dark:border-purple-500/10',
    bgClass: 'bg-purple-50/20 dark:bg-purple-950/5'
  },
  python: {
    title: 'Algoritmos & Automação com Python',
    subtitle: 'O Poder da Lógica e Manipulação de Dados',
    desc: 'Projetos e scripts construídos com Python para aprimorar habilidades de lógica, automação de tarefas cotidianas do sistema, manipulação limpa de dados e arquivos locais (como planilhas e CSVs) e estruturas de decisão eficientes.',
    iconName: 'FileCode',
    badgeClass: 'bg-teal-50 text-teal-700 dark:bg-teal-500/10 dark:text-teal-400 border-teal-200 dark:border-teal-500/20',
    borderClass: 'border-teal-200/50 dark:border-teal-500/10',
    bgClass: 'bg-teal-50/20 dark:bg-teal-950/5'
  },
  google_ai_studio: {
    title: 'Engenharia de IA com Google AI Studio',
    subtitle: 'Prototipagem Ágil com Modelos Gemini',
    desc: 'O Google AI Studio é um ambiente de prototipagem incrivelmente rápido e flexível para testar e integrar os modelos multimodais de inteligência artificial Gemini. Permite criar aplicativos e agentes com engenharia de prompt avançada, ajustes de parâmetros em tempo real, respostas inteligentes estruturadas e integração direta via APIs robustas.',
    iconName: 'Sparkles',
    badgeClass: 'bg-violet-50 text-violet-700 dark:bg-violet-500/10 dark:text-violet-400 border-violet-200 dark:border-violet-500/20',
    borderClass: 'border-violet-200/50 dark:border-violet-500/10',
    bgClass: 'bg-violet-50/20 dark:bg-violet-950/5'
  }
};

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<'institucional' | 'portfolio'>('institucional');
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');
  const [filter, setFilter] = useState<string>('all');
  const [hoveredCategory, setHoveredCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [isProjectsLoading, setIsProjectsLoading] = useState(true);

  // Trigger simulated loading skeleton when filter, search query, or current screen changes
  useEffect(() => {
    if (currentScreen !== 'portfolio') return;
    setIsProjectsLoading(true);
    const timer = setTimeout(() => {
      setIsProjectsLoading(false);
    }, 450); // elegant and snappy duration for skeleton pulse
    return () => clearTimeout(timer);
  }, [filter, searchQuery, currentScreen]);

  // Monitor scroll height to show/hide "Back to Top" button
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };
  
  // Custom Screen Switching Toast
  const [toast, setToast] = useState<{ message: string; type: 'institucional' | 'portfolio' | 'share' } | null>(null);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const isFirstRender = useRef(true);

  // Trigger toast on screen changes
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    const message = currentScreen === 'institucional'
      ? 'Você entrou na seção Institucional da Escola'
      : 'Você entrou na área do Portfólio de Projetos';

    setToast({ message, type: currentScreen === 'institucional' ? 'institucional' : 'portfolio' });

    const timer = setTimeout(() => {
      setToast(null);
    }, 2800);

    return () => clearTimeout(timer);
  }, [currentScreen]);

  const handleShare = async () => {
    const shareData = {
      title: 'Isabelly Ramos - Portfólio de Desenvolvimento de Sistemas',
      text: 'Confira o portfólio de projetos e a jornada de aprendizado da estudante Isabelly Ramos dos Santos.',
      url: window.location.href,
    };

    if (navigator.share && navigator.canShare && navigator.canShare(shareData)) {
      try {
        await navigator.share(shareData);
        setToast({ message: 'Compartilhado com sucesso!', type: 'share' });
        setTimeout(() => setToast(null), 3000);
      } catch (err) {
        if ((err as Error).name !== 'AbortError') {
          console.error('Erro ao compartilhar:', err);
        }
      }
    } else {
      // Fallback to Clipboard copy
      try {
        await navigator.clipboard.writeText(window.location.href);
        setToast({ message: 'Link copiado para a área de transferência!', type: 'share' });
        setTimeout(() => setToast(null), 3000);
      } catch (err) {
        console.error('Erro ao copiar link:', err);
      }
    }
  };

  // QR Code Modal State
  const [qrModalOpen, setQrModalOpen] = useState(false);
  const [selectedQrUrl, setSelectedQrUrl] = useState('');
  const [selectedQrTitle, setSelectedQrTitle] = useState('');
  const [qrModalType, setQrModalType] = useState<'expo' | 'whatsapp' | 'generic'>('expo');

  // Sincroniza tema com localstorage e DOM classes
  useEffect(() => {
    const savedTheme = localStorage.getItem('school_portfolio_theme') as 'light' | 'dark' | null;
    const initialTheme = savedTheme || 'dark';
    setTheme(initialTheme);
    if (initialTheme === 'light') {
      document.documentElement.classList.remove('dark');
      document.documentElement.classList.add('light');
    } else {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
    }
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    localStorage.setItem('school_portfolio_theme', nextTheme);
    if (nextTheme === 'light') {
      document.documentElement.classList.remove('dark');
      document.documentElement.classList.add('light');
    } else {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
    }
  };

  const handleOpenQrCode = (url: string, title: string, type: 'expo' | 'whatsapp' | 'generic' = 'expo') => {
    setSelectedQrUrl(url);
    setSelectedQrTitle(title);
    setQrModalType(type);
    setQrModalOpen(true);
  };

  // Filter projects by category and query search
  const filteredProjects = PROJECTS.filter((proj) => {
    const matchesCategory = filter === 'all' || proj.category === filter;
    const matchesQuery =
      proj.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      proj.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesQuery;
  });

  const categories = [
    { value: 'all', label: 'Todos os Projetos' },
    { value: 'gamma', label: 'Gamma Slides' },
    { value: 'js', label: 'JavaScript' },
    { value: 'html', label: 'HTML & CSS' },
    { value: 'json', label: 'JSON' },
    { value: 'expo', label: 'Expo Mobile' },
    { value: 'notebooklm', label: 'Notebook LM' },
    { value: 'python', label: 'Python' },
    { value: 'google_ai_studio', label: 'Google AI Studio' }
  ];

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 transition-colors duration-300 dark:bg-slate-950 dark:text-slate-100 pb-12">
      
      {/* Interactive Global Level Header/Navbar */}
      <Navbar
        currentScreen={currentScreen}
        onNavigate={setCurrentScreen}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      {/* Floating LinkedIn Prompt on Institutional (To boost visibility) */}
      {currentScreen === 'institucional' && (
        <div className="mx-auto max-w-7xl px-4 pt-3 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 rounded-2xl bg-white border border-slate-200 p-4 shadow-sm dark:border-white/5 dark:bg-slate-900/40">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white font-extrabold shadow-lg shadow-indigo-500/20">
                DS
              </div>
              <div>
                <p className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">PROJETOS DESENVOLVIDOS POR</p>
                <h4 className="text-sm font-extrabold text-slate-950 dark:text-white">
                  Isabelly Ramos dos Santos • 3º Ano A
                </h4>
              </div>
            </div>
            
            <div className="flex items-center gap-3 w-full sm:w-auto">
              {/* LinkedIn button */}
              <a
                href="https://www.linkedin.com/in/isabelly-ramos-dos-santos-a99b3840b"
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-1 sm:flex-none items-center justify-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-bold text-white hover:bg-indigo-500 hover:shadow-lg hover:shadow-indigo-600/20 transition-all cursor-pointer"
              >
                <Linkedin className="h-4 w-4" />
                <span>Meu LinkedIn</span>
              </a>
            </div>
          </div>
        </div>
      )}

      <AnimatePresence mode="wait">
        {currentScreen === 'institucional' ? (
          <motion.div
            key="institucional"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            className="space-y-12"
          >
            {/* Enhanced High-Fidelity Hero */}
            <ScrollFadeIn className="relative overflow-hidden pt-12 pb-16 md:py-20">
              {/* Ambient Background decoration */}
              <div className="absolute top-1/4 left-1/2 -z-10 h-72 w-72 -translate-x-1/2 rounded-full bg-indigo-550/10 blur-3xl" />
              <div className="absolute top-1/3 left-1/4 -z-10 h-60 w-60 -translate-x-1/2 rounded-full bg-slate-500/5 blur-3xl" />

              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid items-center gap-12 md:grid-cols-12">
                  
                  {/* Left Column: Text & Buttons */}
                  <div className="text-left md:col-span-7 flex flex-col items-start">
                    <div className="inline-flex items-center gap-2 rounded-full bg-indigo-50 px-3.5 py-1 text-xs font-bold text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-400">
                      <span>Colégio Estadual Unidade Polo</span>
                    </div>
                    
                    <h1 className="mt-6 text-3xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-teal-400 sm:text-5xl md:text-5xl lg:text-6xl font-display leading-[1.1]">
                      Transformando o Futuro através da Educação Moderna.
                    </h1>
                    
                    <p className="mt-6 text-base md:text-lg leading-relaxed text-slate-500 dark:text-slate-400 max-w-2xl">
                      Site institucional dedicado ao compartilhamento de conhecimentos técnicos, metodologias modernas e a integração ativa de nossa comunidade estudantil com foco em inovação científica e tecnológica.
                    </p>

                    <div className="mt-8 flex flex-wrap gap-4 w-full sm:w-auto">
                      <button
                        onClick={() => setCurrentScreen('portfolio')}
                        className="cursor-pointer inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-indigo-600/20 hover:bg-indigo-500 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-indigo-600/30 transition-all duration-200 w-full sm:w-auto"
                      >
                        <MessageSquareCode className="h-4 w-4" />
                        <span>Ver Atividades do Técnico</span>
                      </button>
                      <a
                        href="#cursos-anchor"
                        className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-6 py-3.5 text-sm font-bold text-slate-700 hover:bg-slate-50 transition-all duration-200 dark:border-white/5 dark:bg-slate-900/60 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white w-full sm:w-auto"
                      >
                        <span>Conhecer Cursos Técnicos</span>
                        <ChevronRight className="h-4 w-4" />
                      </a>
                    </div>
                  </div>

                  {/* Right Column: Beautiful School Logo Showcase */}
                  <div className="flex justify-center md:col-span-5 relative">
                    <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-indigo-500 to-teal-500 opacity-20 blur-xl dark:opacity-30" />
                    <SchoolLogo 
                      variant="full" 
                      size="lg" 
                      className="relative border-slate-200/60 shadow-xl shadow-slate-150/20 dark:border-white/5 dark:bg-slate-900/50 dark:shadow-slate-950/40 transform hover:scale-[1.02] transition-all duration-300" 
                    />
                  </div>

                </div>
              </div>
            </ScrollFadeIn>

            {/* Core Interactive Segment: Courses & Quick Explorer */}
            <ScrollFadeIn id="cursos-anchor" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 scroll-mt-20 space-y-12">
              <CourseExplorer />
              <Timeline />
            </ScrollFadeIn>

            {/* Quick Stats Grid representing institutional excellence */}
            <ScrollFadeIn className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm dark:border-white/5 dark:bg-slate-900/30">
                  <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-100/60 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400">
                    <Award className="h-5.5 w-5.5" />
                  </div>
                  <h4 className="mt-4 text-xl font-bold text-slate-900 dark:text-white">Práticas Reais</h4>
                  <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    Experiências e laboratórios técnicos focados na consolidação de sistemas, scripts funcionais e integrações reativas de alto gabarito.
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm dark:border-white/5 dark:bg-slate-900/30">
                  <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-100/60 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400">
                    <Lightbulb className="h-5.5 w-5.5" />
                  </div>
                  <h4 className="mt-4 text-xl font-bold text-slate-900 dark:text-white">Metodologia Robusta</h4>
                  <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    Aulas desenhadas para prover sólida sustentação matemática, raciocínio lógico focado em algoritmos e resolução ágil.
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm dark:border-white/5 dark:bg-slate-900/30">
                  <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-100/60 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400">
                    <Smartphone className="h-5.5 w-5.5" />
                  </div>
                  <h4 className="mt-4 text-xl font-bold text-slate-900 dark:text-white">Equipado para o Mercado</h4>
                  <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    Criação continuada de portfólio prático de alta integridade, pronto para demonstrar reais competências em entrevistas e canais profissionais.
                  </p>
                </div>
              </div>
            </ScrollFadeIn>

            {/* Map Section */}
            <ScrollFadeIn id="contatos-anchor" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <SchoolMap />
            </ScrollFadeIn>
          </motion.div>
        ) : (
          <motion.div
            key="portfolio"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10 pt-8"
          >
            {/* Header student card layout */}
            <ScrollFadeIn className="relative rounded-3xl border border-slate-200 bg-white p-6 md:p-8 backdrop-blur-md shadow-sm dark:border-white/5 dark:bg-slate-900/50">
              <div className="absolute top-0 right-0 -mr-6 -mt-6 h-36 w-36 rounded-full bg-indigo-500/10 blur-2xl pointer-events-none" />
              
              <div className="flex flex-col gap-6 md:gap-8">
                {/* Student Info Presentation Row */}
                <div className="flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left">
                  {/* Visual Avatar Placeholder representing Code Professional */}
                  <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-indigo-600 text-white text-2xl font-black shadow-lg shadow-indigo-500/25 transition-transform duration-300 hover:scale-105">
                    IR
                  </div>
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5">
                      <h2 className="text-xl md:text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                        Isabelly Ramos dos Santos
                      </h2>
                      <span className="inline-flex rounded-full bg-indigo-50 px-2.5 py-0.5 text-[10px] font-bold text-indigo-700 uppercase tracking-wide border border-indigo-200 dark:bg-indigo-500/10 dark:text-indigo-400 dark:border-indigo-500/15">
                        3º Ano A • DS
                      </span>
                    </div>
                    <p className="text-sm md:text-base font-medium text-slate-600 dark:text-slate-300">
                      Estudante de Desenvolvimento de Sistemas no Colégio Estadual Unidade Polo de Arapongas.
                    </p>
                    <p className="text-xs font-mono text-slate-450 dark:text-slate-400">
                      💻 Foco principal: Desenvolvimento Web Frontend, Lógica JS, Apps com React Native e Processamento de Dados.
                    </p>
                  </div>
                </div>

                {/* Quick actions row - now separated and fully fluid */}
                <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 pt-6 border-t border-slate-100 dark:border-white/5">
                  <a
                    href="https://www.linkedin.com/in/isabelly-ramos-dos-santos-a99b3840b"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-xs font-bold text-white hover:bg-indigo-555 hover:bg-indigo-500 hover:shadow-lg hover:shadow-indigo-650/20 hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
                  >
                    <Linkedin className="h-4.5 w-4.5" />
                    <span>Meu LinkedIn</span>
                  </a>
                  
                  <button
                    onClick={() => handleOpenQrCode('https://wa.me/5543984555899?text=Olá Isabelly! Vi o seu portfólio de Desenvolvimento de Sistemas.', 'WhatsApp para Dúvidas ou Feedbacks', 'whatsapp')}
                    className="cursor-pointer flex items-center justify-center gap-2 rounded-xl border border-emerald-250 bg-emerald-50 px-5 py-3 text-xs font-bold text-emerald-700 hover:bg-emerald-100 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 dark:border-emerald-500/20 dark:bg-emerald-500/10 dark:text-emerald-400 dark:hover:bg-emerald-500/15"
                  >
                    <MessageCircle className="h-4.5 w-4.5 text-emerald-600 dark:text-emerald-400" />
                    <span>WhatsApp QR Code</span>
                  </button>

                  <button
                    onClick={() => setCurrentScreen('institucional')}
                    className="cursor-pointer flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-5 py-3 text-xs font-bold text-slate-700 hover:bg-slate-100 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 dark:border-white/5 dark:bg-slate-900/60 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
                  >
                    <GraduationCap className="h-4.5 w-4.5 text-indigo-600 dark:text-indigo-400" />
                    <span>Ver Informações da Escola</span>
                  </button>

                  <button
                    onClick={handleShare}
                    className="cursor-pointer flex items-center justify-center gap-2 rounded-xl border border-indigo-250 bg-indigo-50 px-5 py-3 text-xs font-bold text-indigo-755 text-indigo-700 hover:bg-indigo-100 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 dark:border-indigo-500/20 dark:bg-indigo-500/10 dark:text-indigo-400 dark:hover:bg-indigo-500/15"
                  >
                    <Share2 className="h-4.5 w-4.5 text-indigo-600 dark:text-indigo-400" />
                    <span>Compartilhar</span>
                  </button>
                </div>
              </div>
            </ScrollFadeIn>

            {/* Letter / Introduction */}
            <ScrollFadeIn className="mx-auto max-w-3xl text-center space-y-3.5">
              <div className="flex flex-wrap justify-center items-center gap-2">
                <span className="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-400">
                  <Sparkles className="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-400" />
                  Evolução e Prática Constante
                </span>
                
                <motion.span 
                  initial={{ opacity: 0, scale: 0.8, y: -5 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ delay: 0.25, duration: 0.4 }}
                  className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400 border border-emerald-200/40 dark:border-emerald-500/15 shadow-sm hover:scale-105 transition-transform duration-200"
                >
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                  </span>
                  <AnimatedCounter value={PROJECTS.length} /> Projetos Cadastrados
                </motion.span>
              </div>
              <h3 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                Meus Projetos e Códigos Realizados
              </h3>
              <p className="text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                Coleciono aqui as minhas atividades, exercícios de lógica e projetos de modelagem desenvolvidos no curso. Esse registro demonstra o meu progresso prático desde os conceitos mais básicos de laços até aplicações e arquitetura de dados.
              </p>
            </ScrollFadeIn>

            {/* Technology distribution chart */}
            <ScrollFadeIn>
              <TechDistributionChart />
            </ScrollFadeIn>

            {/* Filter Navigation and Search Bar */}
            <ScrollFadeIn className="space-y-4">
              {/* Discreet Tip Banner */}
              <div className="flex items-start gap-2.5 rounded-xl border border-indigo-100 bg-indigo-50/40 p-3 text-xs text-indigo-800 dark:border-indigo-500/10 dark:bg-indigo-950/15 dark:text-indigo-300">
                <Info className="mt-0.5 h-4 w-4 text-indigo-500 shrink-0" />
                <p className="leading-relaxed">
                  <strong>Dica de busca:</strong> Você pode navegar rapidamente pelos projetos clicando nos botões de <strong>categoria</strong> ou digitando palavras-chave no campo de <strong>pesquisa</strong> ao lado.
                </p>
              </div>

              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                
                {/* Category buttons tab */}
                <div className="flex flex-wrap gap-1.5">
                  {categories.map((cat, idx) => (
                    <motion.button
                      key={cat.value}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.3,
                        delay: idx * 0.05,
                        ease: 'easeOut'
                      }}
                      onClick={() => {
                        setFilter(cat.value);
                      }}
                      className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold tracking-wide transition-all ${
                        filter === cat.value
                          ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/15'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-900/60 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-200'
                      }`}
                    >
                      {cat.label}
                    </motion.button>
                  ))}
                </div>

                {/* Real-time search bar */}
                <div className="relative w-full md:w-72 shrink-0">
                  <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-450 dark:text-slate-400" />
                  <input
                    type="text"
                    placeholder="Pesquisar projetos..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full rounded-full border border-slate-200 bg-white py-2 pl-10 pr-4 text-xs text-slate-900 placeholder-slate-400 outline-none focus:border-indigo-600 dark:border-white/5 dark:bg-slate-900/60 dark:text-white dark:placeholder-slate-450"
                  />
                </div>

              </div>

              {/* Dynamic Category Explanation Banner */}
              {(() => {
                const activeDetail = CATEGORY_DETAILS[filter] || CATEGORY_DETAILS['all'];
                return (
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={filter}
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.2 }}
                      className={`rounded-2xl border p-4 shadow-sm transition-all duration-300 ${activeDetail.borderClass} ${activeDetail.bgClass}`}
                    >
                      <div className="flex items-start gap-4">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white shadow-sm dark:bg-slate-900 border border-slate-200/50 dark:border-white/5">
                          {activeDetail.iconName === 'Sparkles' && <Sparkles className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />}
                          {activeDetail.iconName === 'BookOpen' && <BookOpen className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />}
                          {activeDetail.iconName === 'FileCode' && <FileCode className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />}
                          {activeDetail.iconName === 'Smartphone' && <Smartphone className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />}
                          {activeDetail.iconName === 'LayoutGrid' && <LayoutGrid className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />}
                        </div>
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                              {activeDetail.title}
                            </h4>
                            <span className={`rounded-full border px-2 py-0.5 text-[9px] font-extrabold uppercase tracking-widest ${activeDetail.badgeClass}`}>
                              {activeDetail.subtitle}
                            </span>
                          </div>
                          <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                            {activeDetail.desc}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                );
              })()}

              {/* Results count text & View Switcher */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs text-slate-500 dark:text-slate-400 font-medium">
                <div>
                  Mostrando <strong className="text-indigo-650 dark:text-indigo-400">{filteredProjects.length}</strong> de <strong className="text-slate-800 dark:text-slate-200">{PROJECTS.length}</strong> projetos registrados.
                </div>
                <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-full dark:bg-slate-900 border border-slate-200/50 dark:border-white/5">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold transition-all cursor-pointer ${
                      viewMode === 'grid'
                        ? 'bg-white text-indigo-600 shadow-sm dark:bg-slate-805 dark:bg-slate-800 dark:text-indigo-400'
                        : 'text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200'
                    }`}
                  >
                    <LayoutGrid className="h-3.5 w-3.5" />
                    <span>Grade</span>
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold transition-all cursor-pointer ${
                      viewMode === 'list'
                        ? 'bg-white text-indigo-600 shadow-sm dark:bg-slate-805 dark:bg-slate-800 dark:text-indigo-400'
                        : 'text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200'
                    }`}
                  >
                    <List className="h-3.5 w-3.5" />
                    <span>Lista</span>
                  </button>
                </div>
              </div>
            </ScrollFadeIn>

            {/* Grid or List of Projects */}
            <ScrollFadeIn>
              {isProjectsLoading ? (
                <div className={viewMode === 'grid' ? "grid gap-6 sm:grid-cols-2 lg:grid-cols-3" : "flex flex-col gap-4"}>
                  {Array.from({ length: filteredProjects.length > 0 ? filteredProjects.length : 3 }).map((_, idx) => (
                    <ProjectCardSkeleton key={idx} index={idx} viewMode={viewMode} />
                  ))}
                </div>
              ) : filteredProjects.length > 0 ? (
                <div className={viewMode === 'grid' ? "grid gap-6 sm:grid-cols-2 lg:grid-cols-3" : "flex flex-col gap-4"}>
                  <AnimatePresence mode="popLayout">
                    {filteredProjects.map((proj, idx) => (
                      <ProjectCard
                        key={proj.title}
                        project={proj}
                        index={idx}
                        viewMode={viewMode}
                        onOpenQrCode={handleOpenQrCode}
                      />
                    ))}
                  </AnimatePresence>
                </div>
              ) : (
                <div className="rounded-2xl border border-dashed border-slate-200 bg-white py-12 text-center text-slate-500 dark:border-white/10 dark:bg-slate-950/20">
                  <p className="text-sm">Nenhum projeto encontrado para os filtros atuais.</p>
                  <button
                    onClick={() => {
                      setFilter('all');
                      setSearchQuery('');
                    }}
                    className="mt-3 cursor-pointer text-xs font-bold text-indigo-400 hover:underline"
                  >
                    Limpar todos os filtros de busca
                  </button>
                </div>
              )}
            </ScrollFadeIn>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />

      {/* QR Code Dialog Wrapper */}
      <QrCodeModal
        isOpen={qrModalOpen}
        onClose={() => setQrModalOpen(false)}
        url={selectedQrUrl}
        title={selectedQrTitle}
        type={qrModalType}
      />

      {/* Interactive Screen Switching Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 15, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 350, damping: 25 }}
            className="fixed bottom-6 left-4 right-4 z-50 mx-auto flex max-w-sm items-center justify-between gap-3 rounded-2xl border border-indigo-200/50 bg-white/95 p-4 pr-3 shadow-xl shadow-slate-100/40 backdrop-blur-md dark:border-indigo-500/20 dark:bg-slate-900/95 dark:shadow-none sm:bottom-8 sm:right-8 sm:left-auto sm:mx-0"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-white bg-indigo-600 shadow-lg shadow-indigo-600/20">
                {toast.type === 'institucional' ? (
                  <GraduationCap className="h-5 w-5" />
                ) : toast.type === 'share' ? (
                  <Share2 className="h-5 w-5" />
                ) : (
                  <Sparkles className="h-5 w-5" />
                )}
              </div>
              <div className="space-y-0.5">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {toast.type === 'institucional' ? 'Seção Escolar' : toast.type === 'share' ? 'Compartilhar' : 'Meu Portfólio'}
                </span>
                <p className="text-xs font-bold text-slate-900 dark:text-white leading-tight">
                  {toast.message}
                </p>
              </div>
            </div>
            
            <button
              onClick={() => setToast(null)}
              className="group flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              aria-label="Fechar notificação"
            >
              <X className="h-4 w-4 text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-200 transition-colors" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Scroll to Top Button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={scrollToTop}
            className="fixed bottom-6 right-6 z-40 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-indigo-600 text-white shadow-lg shadow-indigo-600/30 hover:bg-indigo-550 transition-colors focus:outline-none md:bottom-8 md:right-8"
            aria-label="Voltar ao Topo"
            id="back-to-top-button"
          >
            <ArrowUp className="h-5 w-5" />
          </motion.button>
        )}
      </AnimatePresence>

    </div>
  );
}
