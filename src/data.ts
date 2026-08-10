import { Project, Course } from './types';

export const COURSES: Course[] = [
  {
    id: 'ds',
    name: 'Desenvolvimento de Sistemas',
    duration: '1.5 Anos (Lecionado no Ensino Médio Técnico)',
    careerPath: 'Desenvolvedor(a) Front-End, Back-End, Full-Stack, Analista de Sistemas',
    description: 'Domine a criação de sistemas corporativos, websites de alto impacto e aplicativos móveis modernos! O curso abrange lógica com JavaScript, estruturação HTML/CSS, linguagens backend como Python/Node, banco de dados (SQL, JSON) e frameworks modernos de mercado.',
    modules: [
      'Lógica de Programação & Algoritmos',
      'Frontend Moderno (HTML5, CSS3, ES6+ & React)',
      'Backend & APIs (Arquitetura RESTful & JSON)',
      'Banco de Dados Relacional e Não-Relacional',
      'Desenvolvimento Mobile com React Native / Expo'
    ]
  },
  {
    id: 'ia',
    name: 'Técnico em Inteligência Artificial',
    duration: '1.5 Anos (Lecionado no Ensino Médio Técnico)',
    careerPath: 'Engenheiro de Prompt, Analista de Dados, Assistente de IA, Integrador de Modelos Inteligentes',
    description: 'Explore a fronteira da inovação com Inteligência Artificial e Aprendizado de Máquina. Aprenda a programar modelos preditivos, processamento de linguagem natural (PLN), treinamento de algoritmos e aplicação prática de ferramentas de GenAI no mundo dos negócios.',
    modules: [
      'Introdução ao Python e Engenharia de Dados',
      'Algoritmos de Aprendizado de Máquina (Machine Learning)',
      'Deep Learning & Redes Neurais Células',
      'Engenharia de Prompt & Uso Consciente de LLMs',
      'Ética, Governança e Regulação em Inteligência Artificial'
    ]
  }
];

export const PROJECTS: Project[] = [
  {
    title: 'Agenda Escolar',
    category: 'gamma',
    description: 'Apresentação interativa do projeto de modelagem e resolução para acompanhamento de tarefas da Agenda Escolar de forma unificada.',
    link: 'https://gamma.app/docs/Agenda-Escolar-f6ecilkz0mc8qen'
  },
  {
    title: 'Startup & Inovação',
    category: 'gamma',
    description: 'Exploração de ecossistemas inovadores, metodologias ágeis de criação e amadurecimento corporativo moderno.',
    link: 'https://gamma.app/docs/Startups-Inovacao-e-Empreendedorismo-13dpo8nr0fk2jnc'
  },
  {
    title: 'Propriedades Intelectuais',
    category: 'gamma',
    description: 'Análise aprofundada dos conceitos legais, direitos autorais de software e marcas aplicadas na era do desenvolvimento digital.',
    link: 'https://gamma.app/docs/Propriedades-Intelectuais-4sd4vbbwa32nhz8'
  },
  {
    title: 'Métricas nos Negócios',
    category: 'gamma',
    description: 'Melhorias contínuas baseadas em indicadores chave (KPIs), métricas de vaidade vs. conversão real e maturidade empresarial.',
    link: 'https://gamma.app/docs/Metricas-e-Melhorias-nos-Negocios-raa1zgfuanfvva6'
  },
  {
    title: 'Plano de Negócios',
    category: 'gamma',
    description: 'Documento estruturado detalhando o plano de viabilidade comercial e técnica da nossa ferramenta de Agenda Escolar.',
    link: 'https://gamma.app/docs/Plano-de-Negocios-Agenda-Escolar-yw3n63txee76wg6'
  },
  {
    title: 'Usando For no JS',
    category: 'js',
    description: 'Exercício prático de laços de repetição e iteração iterativa de vetores dinâmicos. Orientação pelo Prof. Robinho.',
    link: 'https://github.com/isabellyrss/UsandoFor/blob/main/usandofor.js',
    isCodeLink: true
  },
  {
    title: 'Objeto Carro JS',
    category: 'js',
    description: 'Domínio de Programação Orientada a Objetos com manipulação de propriedades, construtores e métodos em Javascript ES6+.',
    link: 'https://github.com/isabellyrss/todososexerciciosportfolio/blob/main/Carro.js',
    isCodeLink: true
  },
  {
    title: 'Sistema de Notas',
    category: 'js',
    description: 'Lógica condicional aplicada para controle escolar, cáculo estatístico de médias, recuperação e validações.',
    link: 'https://github.com/isabellyrss/todososexerciciosportfolio/blob/main/notas.js',
    isCodeLink: true
  },
  {
    title: 'Usando Break',
    category: 'js',
    description: 'Controle de fluxo de execução em estruturas de repetição infinitas com flags lógicas no JS.',
    link: 'https://github.com/isabellyrss/UsandoBreakJs/blob/main/usandobreak.js',
    isCodeLink: true
  },
  {
    title: 'Média Se',
    category: 'js',
    description: 'Estruturação de cálculos de ponderações matemáticas e filtros lógicos aplicados a arranjos numéricos.',
    link: 'https://github.com/isabellyrss/MediaSeJs/blob/main/M%C3%A9dia_Se.js',
    isCodeLink: true
  },
  {
    title: 'Selection Sort',
    category: 'js',
    description: 'Implementação clássica do algoritmo de ordenação por seleção de menor item, explorando análise de complexidade.',
    link: 'https://github.com/isabellyrss/selectionSort.js/blob/main/selectionSort.js',
    isCodeLink: true
  },
  {
    title: 'Insertion Sort',
    category: 'js',
    description: 'Implementação didática do algoritmo de ordenação por inserção direta, simulando ordenação de cartas de baralho.',
    link: 'https://github.com/isabellyrss/insertionSortJS/blob/main/insertionSort.js',
    isCodeLink: true
  },
  {
    title: 'Pacman HTML',
    category: 'html',
    description: 'Recriação visual e estrutural do clássico ícone dos videogames utilizando canvas e CSS dinâmico. Prof: Robson.',
    link: 'https://isabellyrss.github.io/pacman.html/pacman.html'
  },
  {
    title: 'Página de Vendas',
    category: 'html',
    description: 'Página de conversão estruturada com HTML5 e estilizada com CSS3 responsivo, focada na apresentação profissional de produtos e técnicas de vendas.',
    link: 'https://isabellyrss.github.io/Vendas/vendas.html'
  },
  {
    title: 'Loja de Livros Online',
    category: 'html',
    description: 'Plataforma interativa de e-commerce para compra de livros online, desenvolvida com HTML5 e estilizada com CSS3 responsivo.',
    link: 'https://isabellyrss.github.io/MEU-SITE/index.html'
  },
  {
    title: 'Portal de Times de Futebol',
    category: 'html',
    description: 'Website interativo estruturado com HTML5 e estilizado com CSS3 responsivo, focado na apresentação de informações, estatísticas e elencos de times de futebol.',
    link: 'https://isabellyrss.github.io/TIMESB/index.html'
  },
  {
    title: 'Locadora Online',
    category: 'html',
    description: 'Plataforma web de locação de filmes desenvolvida com HTML5 e CSS3, com design totalmente responsivo e catálogo de títulos organizado por categorias.',
    link: 'https://isabellyrss.github.io/LOCADORA/index.html'
  },
  {
    title: 'Portal de Colecionador',
    category: 'html',
    description: 'Plataforma interativa voltada para colecionadores de itens diversos, desenvolvida com HTML5 e CSS3 responsivo, facilitando a exibição, compra e venda de itens e colecionáveis raros.',
    link: 'https://isabellyrss.github.io/sitecolecao/index.html'
  },
  {
    title: 'Lanchonete Escolar',
    category: 'html',
    description: 'Plataforma web para lanchonete de ambiente escolar desenvolvida com HTML5 e CSS3, apresentando cardápios organizados, preços, combos e design responsivo de fácil navegação.',
    link: 'https://isabellyrss.github.io/LANCHONETEESCOLAR/index.html'
  },
  {
    title: 'Portal de Transportadora',
    category: 'html',
    description: 'Website profissional desenvolvido com HTML5 e CSS3 responsivo para apresentação de serviços de logística, rastreamento de cargas e soluções de transporte.',
    link: 'https://isabellyrss.github.io/transportadora/index.html'
  },
  {
    title: 'Portal de Estados',
    category: 'html',
    description: 'Guia interativo contendo informações, dados geográficos e curiosidades sobre diferentes estados, estruturado com HTML5 e estilizado com CSS3 responsivo.',
    link: 'https://isabellyrss.github.io/ESTADOS/estado.html'
  },
  {
    title: 'Cliente JSON',
    category: 'json',
    description: 'Esquema de dados padronizado para representação estruturada de clientes, endereços e pedidos em formato JSON.',
    link: 'https://github.com/isabellyrss/cliente.json/blob/main/cliente.json',
    isCodeLink: true
  },
  {
    title: 'App Lista',
    category: 'expo',
    description: 'Aplicativo mobile nativo desenvolvido em React Native utilizando listas interativas e scroll suave de alto desempenho.',
    link: 'https://snack.expo.dev/@isabellyr/lista',
    qrCodeData: 'https://snack.expo.dev/@isabellyr/lista'
  },
  {
    title: 'App Imagens Trocadas',
    category: 'expo',
    description: 'Carrossel e galeria dinâmica de imagens com estado local e transições reativas fluidas em ambiente mobile.',
    link: 'https://snack.expo.dev/@isabellyr/carrossel-de-imagens',
    qrCodeData: 'https://snack.expo.dev/@isabellyr/carrossel-de-imagens'
  },
  {
    title: 'Projeto Notebook LM',
    category: 'notebooklm',
    description: 'Análise de dados avançada e resumos inteligentes estruturados com suporte direto de Notebook LM da Google.',
    link: 'https://notebooklm.google.com/notebook/386825d7-3ebf-4e5e-9538-323fa2be04e1'
  },
  {
    title: 'Import Python',
    category: 'python',
    description: 'Script demonstrando importação de módulos, manipulação de arquivos locais e bibliotecas utilitárias em Python.',
    link: 'https://github.com/isabellyrss/todososexerciciosportfolio/blob/main/import.py',
    isCodeLink: true
  },
  {
    title: 'Easy Finance - Controle Financeiro Pessoal',
    category: 'google_ai_studio',
    description: 'Aplicativo inteligente de gestão financeira pessoal e planejamento de orçamentos criado na plataforma Google AI Studio.',
    link: 'https://teal-shortbread-eb56fd.netlify.app/'
  },
  {
    title: 'Abastece.Journal',
    category: 'google_ai_studio',
    description: 'Diário e registro inteligente de abastecimentos e controle de consumo de combustível criado na plataforma Google AI Studio.',
    link: 'https://rad-vacherin-bae3f6.netlify.app/'
  },
  {
    title: 'ChojiClass',
    category: 'google_ai_studio',
    description: 'Plataforma gamificada inteligente para engajamento de turmas, criação de missões e gerenciamento de recompensas escolares criada no Google AI Studio.',
    link: 'https://subtle-eclair-f96d7f.netlify.app/'
  },
  {
    title: 'CodeLingo',
    category: 'google_ai_studio',
    description: 'Aplicativo interativo inspirado no Duolingo, projetado para o aprendizado prático e gamificado de lógica de programação e linguagens de software.',
    link: 'https://hilarious-donut-6e5226.netlify.app/'
  },
  {
    title: 'Patinhas & Fofuras',
    category: 'google_ai_studio',
    description: 'Sistema completo e inteligente de agendamento e gerenciamento de serviços para petshops, otimizando o atendimento e cuidados com os pets.',
    link: 'https://dainty-sunburst-1b52c0.netlify.app/'
  },
  {
    title: 'App Academia',
    category: 'google_ai_studio',
    description: 'Aplicativo completo de gestão de treinos e acompanhamento de rotina fitness criado na plataforma Google AI Studio.',
    link: 'https://taupe-souffle-b67222.netlify.app/'
  },
  {
    title: 'LocaSystem Pro',
    category: 'google_ai_studio',
    description: 'Sistema completo de gestão para locadoras com controle de frota, reservas e clientes criado na plataforma Google AI Studio.',
    link: 'https://cosmic-dodol-1e8b2d.netlify.app/'
  }
];
