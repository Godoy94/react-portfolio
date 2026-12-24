import type { ProjectItem, SkillGroup, TimelineItem } from '../types/portfolio';

export const PROJECTS: ProjectItem[] = [
  {
    id: 'react-ibge-explorer',
    title: 'IBGE Explorer',
    description:
      'Explorador interativo de estados, municípios e frequência de nomes por década consumindo as APIs públicas do IBGE.',
    category: 'React',
    tags: ['React 19', 'TypeScript', 'API REST', 'Vitest'],
    repoUrl: 'https://github.com/Godoy94/react-ibge-explorer',
    highlight: '66 testes automatizados',
  },
  {
    id: 'angular-space-news',
    title: 'Órbita News',
    description:
      'Portal de notícias espaciais construído em Angular 22 com Signals, filtros por fonte e consumo da Spaceflight News API v4.',
    category: 'Angular',
    tags: ['Angular 22', 'Signals', 'TypeScript', 'RxJS'],
    repoUrl: 'https://github.com/Godoy94/angular-space-news',
    highlight: 'Arquitetura Standalone + Signals',
  },
  {
    id: 'react-whats-clone',
    title: 'Whats Clone',
    description:
      'Interface inspirada no WhatsApp Web com busca sem acentos, envio de mensagens, seletor de emojis e navegação responsiva.',
    category: 'React',
    tags: ['React 19', 'TypeScript', 'Tailwind CSS', 'Acessibilidade'],
    repoUrl: 'https://github.com/Godoy94/react-whats-clone',
    demoUrl: 'https://whats-clone-one.vercel.app',
    highlight: 'Publicado na Vercel',
  },
  {
    id: 'angular-clock-basic',
    title: 'Suíte de Tempo Angular',
    description:
      'Relógios mundiais, cronômetro com voltas, temporizador configurável e alarmes em Angular 22 com persistência local.',
    category: 'Angular',
    tags: ['Angular 22', 'TypeScript', 'Signals', 'SCSS'],
    repoUrl: 'https://github.com/Godoy94/angular-clock-basic',
    highlight: '46 testes unitários',
  },
  {
    id: 'react-my-drums',
    title: 'myDrums',
    description:
      'Bateria virtual no navegador com nove pads acionados por teclado, clique ou toque e compositor de sequências rítmicas.',
    category: 'TypeScript',
    tags: ['React 19', 'TypeScript', 'Web Audio', 'Tailwind CSS'],
    repoUrl: 'https://github.com/Godoy94/react-my-drums',
    demoUrl: 'https://my-drums.vercel.app',
    highlight: 'Baixa latência + Acessível',
  },
  {
    id: 'react-native-teucard',
    title: 'Apps & Backoffice Varejo',
    description:
      'Experiência prática em aplicativos React Native publicados na App Store e Google Play e micro frontends web com Webpack.',
    category: 'Mobile',
    tags: ['React Native', 'Micro Frontends', 'TypeScript', 'Fintech'],
    repoUrl: 'https://github.com/Godoy94',
    highlight: 'Produção em grande varejo',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: 'Front-end Web',
    subtitle: 'Interfaces rápidas, responsivas e acessíveis',
    skills: [
      { name: 'React 19 & Hooks', level: 'Avançado' },
      { name: 'TypeScript', level: 'Avançado' },
      { name: 'Angular 22 & Signals', level: 'Avançado' },
      { name: 'HTML5, CSS3 & Tailwind', level: 'Avançado' },
    ],
  },
  {
    title: 'Mobile & Arquitetura',
    subtitle: 'Soluções escaláveis para web e mobile',
    skills: [
      { name: 'React Native', level: 'Avançado' },
      { name: 'Micro Frontends (Webpack)', level: 'Experiência prática' },
      { name: 'Integração de APIs REST', level: 'Avançado' },
      { name: 'Vite & Design Systems', level: 'Avançado' },
    ],
  },
  {
    title: 'Qualidade & Entrega',
    subtitle: 'Código confiável em produção',
    skills: [
      { name: 'Vitest & Testing Library', level: 'Avançado' },
      { name: 'Git, GitHub Actions & CI/CD', level: 'Avançado' },
      { name: 'Acessibilidade (WCAG / ARIA)', level: 'Sólido' },
      { name: 'Noções de Java / Quarkus / SQL', level: 'Complementar' },
    ],
  },
];

export const TIMELINE: TimelineItem[] = [
  {
    id: 'exp-opah',
    period: 'Abr 2024 — Nov 2026',
    role: 'Desenvolvedor Front-end Pleno',
    organization: 'Opah IT Consulting · Cliente Grupo Nova Era / TeuCard',
    type: 'experience',
    summary:
      'Desenvolvimento do backoffice web em React, aplicativos React Native para clientes e operadores (App Store e Google Play), micro frontends com Webpack e integração de APIs.',
  },
  {
    id: 'edu-pos-es',
    period: 'Em andamento · Prev. Fev 2027',
    role: 'Pós-graduação em Engenharia de Software',
    organization: 'Faculdade Líbano',
    type: 'education',
    summary: 'Arquitetura de software, qualidade, testes automatizados e práticas modernas de engenharia.',
  },
  {
    id: 'edu-mba',
    period: 'Concluído em Mai 2025',
    role: 'MBA em Gestão de TI',
    organization: 'Faculdade Líbano',
    type: 'education',
    summary: 'Governança, gestão de projetos de tecnologia e alinhamento entre produto e negócio.',
  },
  {
    id: 'edu-ads',
    period: 'Concluído em Dez 2022',
    role: 'Tecnólogo em Análise e Desenvolvimento de Sistemas',
    organization: 'Faculdade Flamingo',
    type: 'education',
    summary: 'Desenvolvimento web, orientação a objetos, banco de dados relacionais e engenharia de requisitos.',
  },
  {
    id: 'edu-gti',
    period: 'Concluído em Dez 2020',
    role: 'Tecnólogo em Gestão de TI',
    organization: 'Faculdade Flamingo',
    type: 'education',
    summary: 'Infraestrutura, processos de TI e gestão de serviços.',
  },
];
