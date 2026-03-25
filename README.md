# Curriculum Generator

Gerador de curriculo interativo e open source. O curriculo e o proprio formulario — clique em qualquer campo, edite diretamente e gere um PDF otimizado para ATS.

## Funcionalidades

- **Edicao inline** — cada campo do curriculo e editavel. Clique e digite.
- **PDF otimizado para ATS** — gera PDF com texto real e selecionavel via `@react-pdf/renderer`, compativel com sistemas de recrutamento automatizados.
- **Salva automaticamente** — progresso persistido no navegador via localStorage.
- **Dark mode** — alterna entre modo claro e escuro.
- **Validacao em tempo real** — campos validados com Zod no blur (nome, email, telefone, URLs).
- **Mascaras de input** — telefone `(XX) XXXXX-XXXX` e datas `MM/AAAA` formatados automaticamente.
- **Contatos dinamicos** — adicione ou remova campos como GitHub, LinkedIn, website.
- **Curriculos de exemplo** — na primeira visita, carrega um curriculo aleatorio para demonstracao.
- **SEO completo** — metadata, Open Graph, Twitter Card e JSON-LD.
- **Responsivo** — mobile-first com breakpoints em 640px e 768px.

## Tech Stack

| Tecnologia | Versao | Funcao |
|---|---|---|
| [Next.js](https://nextjs.org) | 16 | Framework (App Router, SSR) |
| [React](https://react.dev) | 19 | UI (Server/Client Components) |
| [TypeScript](https://typescriptlang.org) | 5 | Tipagem (strict mode) |
| [Tailwind CSS](https://tailwindcss.com) | 4 | Estilizacao |
| [@react-pdf/renderer](https://react-pdf.org) | 4 | Geracao de PDF (ATS) |
| [Zod](https://zod.dev) | 4 | Validacao de schemas |
| [Vitest](https://vitest.dev) | 4 | Testes |
| [Vercel](https://vercel.com) | - | Deploy |

## Arquitetura

```
Componentes (RENDER ONLY) -> Hooks (ponte) -> Services (logica) -> Types (contratos)
```

- **`components/`** — renderizacao pura, zero logica de negocio
- **`hooks/`** — ponte entre services e componentes, gerenciam estado React
- **`services/`** — toda logica de negocio (CRUD, validacao, PDF)
- **`types/`** — contratos TypeScript compartilhados
- **`data/`** — dados estaticos e templates

```
app/
├── layout.tsx             # Layout raiz + SEO + JSON-LD
├── page.tsx               # Pagina principal
└── globals.css            # Estilos do curriculo + dark mode
components/
├── ui/                    # Genericos (OnboardingModal)
├── resume/                # Secoes do curriculo
│   ├── ResumeHeader.tsx
│   ├── ResumeAbout.tsx
│   ├── ResumeExperience.tsx
│   ├── ResumeEducation.tsx
│   ├── ResumeSkills.tsx
│   ├── ResumeProjects.tsx
│   ├── ResumeActions.tsx
│   └── ResumeContainer.tsx
└── editable/              # Componentes de edicao inline
    ├── EditableText.tsx
    ├── EditableList.tsx
    ├── EditablePeriod.tsx
    └── EditableSection.tsx
hooks/
├── useResume.tsx           # Estado global (useReducer + Context)
├── useEditableField.ts     # Logica de edicao + validacao
├── useDownloadPdf.ts       # Geracao de PDF
├── useTheme.ts             # Dark mode
└── useOnboarding.ts        # Tutorial primeira visita
services/
├── resumeService.ts        # CRUD localStorage
├── validationService.ts    # Schemas Zod + mascaras
└── pdfService.tsx          # Componente PDF (@react-pdf)
types/
└── resume.ts               # Interfaces e actions
data/
├── defaultResume.ts        # Template vazio
└── sampleResumes.ts        # 8 curriculos de exemplo
```

## Rodando localmente

```bash
# Clonar o repositorio
git clone https://github.com/thallesrafaell/curriculum-generator.git
cd curriculum-generator

# Instalar dependencias
npm install

# Rodar em desenvolvimento
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000).

## Scripts

| Comando | Descricao |
|---|---|
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Build de producao |
| `npm run start` | Servidor de producao |
| `npm run lint` | Linting com ESLint |
| `npm test` | Rodar testes (Vitest) |
| `npm run test:watch` | Testes em modo watch |

## Testes

75 testes cobrindo services, hooks e logica de negocio:

```bash
npm test
```

| Modulo | Testes | Cobre |
|---|---|---|
| `validationService` | 22 | Schemas Zod + mascaras |
| `resumeService` | 7 | CRUD localStorage |
| `resumeReducer` | 25 | Todas as actions do estado |
| `useEditableField` | 6 | Hook de edicao + validacao |
| `pdfService` | 13 | Formatacao de contatos + links |

## PDF e ATS

O PDF gerado segue as melhores praticas para compatibilidade com Applicant Tracking Systems:

- Texto real e selecionavel (nao imagem)
- Layout single-column sem tabelas
- Fonte Helvetica (maxima compatibilidade)
- Hierarquia de headings clara
- Bullet points com caractere simples
- Links clicaveis em azul (email, GitHub, LinkedIn, projetos)
- Margens adequadas (10mm+)

## Deploy

O projeto esta configurado para deploy na [Vercel](https://vercel.com). Basta conectar o repositorio no GitHub:

1. Acesse [vercel.com/new](https://vercel.com/new)
2. Importe o repositorio `curriculum-generator`
3. Deploy automatico a cada push na branch `main`

## Contribuindo

Contribuicoes sao bem-vindas! Para contribuir:

1. Fork o repositorio
2. Crie uma branch: `git checkout -b feat/minha-feature`
3. Faca commits semanticos em portugues
4. Abra um Pull Request

### Convencoes

- **Commits**: semanticos em portugues (`feat:`, `fix:`, `test:`, `chore:`, `style:`, `docs:`)
- **Testes**: padrao Triple A (`// Cenario`, `// Acao`, `// Validacao`)
- **Componentes**: apenas renderizacao, logica em services/hooks
- **TypeScript**: strict mode, zero `any`

## Licenca

[MIT](LICENSE)
