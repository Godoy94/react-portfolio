# Portfólio Front-end — React 19 & TypeScript

Template de portfólio pessoal modernizado (anteriormente `html-portfolio`) para **React 19.3.1**, **TypeScript** e **Vite**, com foco em acessibilidade, responsividade, tema claro/escuro e experiência de navegação fluida em português.

![Prévia do Portfólio em React](docs/screenshot.png)

## Funcionalidades

- **Alternância de tema claro/escuro:** persistida automaticamente em `localStorage`.
- **Projetos filtráveis:** filtro por categoria (`Todos`, `React`, `Angular`, `TypeScript`, `Mobile`) combinado com busca textual instantânea.
- **Seção de habilidades:** competências agrupadas por Front-end Web, Mobile & Arquitetura e Qualidade & Entrega.
- **Linha do tempo:** histórico profissional e formação acadêmica em ordem cronológica.
- **Formulário de contato validado:** validação client-side acessível com feedback por campo e confirmação de envio.

## Stack

- React 19.3.1 + TypeScript 5
- Vite 6
- Vitest + Testing Library
- ESLint 9
- Lucide React
- GitHub Actions CI (Node 22)

## Estrutura do projeto

```text
src/
├── components/
│   ├── ContactSection.tsx   # Formulário de contato com validação
│   └── ProjectsSection.tsx  # Grid de projetos com filtros e busca
├── data/
│   └── portfolioData.ts     # Dados de projetos, skills e trajetória
├── hooks/
│   └── useTheme.ts          # Persistência e alternância de tema
├── types/
│   └── portfolio.ts         # Tipagens de domínio
├── utils/
│   ├── portfolioUtils.ts    # Filtragem de projetos e validação do formulário
│   └── portfolioUtils.test.ts
├── App.tsx
├── App.test.tsx
└── main.tsx
```

## Como executar

```bash
# Instalar dependências
npm install

# Rodar em desenvolvimento
npm run dev

# Executar lint
npm run lint

# Executar testes
npm test

# Gerar build de produção
npm run build
```
