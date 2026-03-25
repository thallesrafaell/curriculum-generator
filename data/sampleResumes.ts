import type { ResumeData } from '@/types/resume'

const SAMPLE_RESUMES: ResumeData[] = [
  {
    header: {
      name: 'Ana Carolina Silva',
      title: 'Desenvolvedora Front-end',
      contacts: [
        { type: 'location', label: 'Localização', value: 'São Paulo, SP - Brasil' },
        { type: 'phone', label: 'Telefone', value: '(11) 98765-4321' },
        { type: 'email', label: 'Email', value: 'ana.carolina@email.com' },
        { type: 'github', label: 'GitHub', value: 'anacarolina', href: 'https://github.com/anacarolina' },
        { type: 'linkedin', label: 'LinkedIn', value: 'anacarolinasilva', href: 'https://linkedin.com/in/anacarolinasilva' },
      ],
    },
    about: 'Desenvolvedora Front-end com 4 anos de experiência criando interfaces modernas e acessíveis. Especialista em React e Next.js, com foco em performance e experiência do usuário. Apaixonada por design systems e componentização.',
    experiences: [
      {
        id: 'exp-1',
        company: 'TechFlow',
        role: 'Desenvolvedora Front-end Pleno',
        period: '03/2023 - Presente',
        items: [
          'Liderança técnica do design system utilizado por 5 squads, reduzindo tempo de desenvolvimento em 30%.',
          'Migração de aplicação legacy jQuery para React com Next.js, melhorando Core Web Vitals em 45%.',
          'Implementação de testes automatizados com Vitest e Testing Library, atingindo 85% de cobertura.',
        ],
      },
      {
        id: 'exp-2',
        company: 'StartupX',
        role: 'Desenvolvedora Front-end Júnior',
        period: '01/2021 - 02/2023',
        items: [
          'Desenvolvimento de landing pages responsivas com React e Tailwind CSS.',
          'Integração com APIs REST e GraphQL para dashboards de analytics.',
          'Participação ativa em code reviews e pair programming.',
        ],
      },
    ],
    education: [
      { id: 'edu-1', course: 'Ciência da Computação', institution: 'USP', location: 'São Paulo', period: '2024' },
    ],
    skills: [
      { id: 'sk-1', category: 'Linguagens', items: 'TypeScript, JavaScript, HTML, CSS' },
      { id: 'sk-2', category: 'Frontend', items: 'React, Next.js, Tailwind CSS, Storybook' },
      { id: 'sk-3', category: 'Testes', items: 'Vitest, Testing Library, Cypress' },
      { id: 'sk-4', category: 'Ferramentas', items: 'Git, Figma, Vercel, GitHub Actions' },
    ],
    projects: [
      { id: 'pj-1', name: 'Design System Aurora', technologies: 'React, TypeScript, Storybook, Tailwind', description: 'Biblioteca de componentes reutilizáveis com documentação interativa e testes visuais.', link: '' },
    ],
  },
  {
    header: {
      name: 'Rafael Oliveira Santos',
      title: 'Engenheiro de Software Back-end',
      contacts: [
        { type: 'location', label: 'Localização', value: 'Belo Horizonte, MG - Brasil' },
        { type: 'phone', label: 'Telefone', value: '(31) 99876-5432' },
        { type: 'email', label: 'Email', value: 'rafael.oliveira@email.com' },
        { type: 'github', label: 'GitHub', value: 'rafaeloliveira', href: 'https://github.com/rafaeloliveira' },
        { type: 'linkedin', label: 'LinkedIn', value: 'rafaelosantos', href: 'https://linkedin.com/in/rafaelosantos' },
      ],
    },
    about: 'Engenheiro de Software com 6 anos de experiência em sistemas distribuídos e microsserviços. Forte atuação com Java e Spring Boot, focado em soluções escaláveis e resilientes para alta demanda.',
    experiences: [
      {
        id: 'exp-1',
        company: 'Banco Digital Neon',
        role: 'Engenheiro de Software Sênior',
        period: '06/2022 - Presente',
        items: [
          'Arquitetura e desenvolvimento de microsserviços processando 2M de transações diárias.',
          'Implementação de event sourcing com Kafka para rastreabilidade completa de operações financeiras.',
          'Mentoria de 4 desenvolvedores juniores com sessões semanais de code review.',
        ],
      },
      {
        id: 'exp-2',
        company: 'Loggi',
        role: 'Desenvolvedor Back-end Pleno',
        period: '03/2019 - 05/2022',
        items: [
          'Desenvolvimento de APIs RESTful com Spring Boot para sistema de rastreamento de entregas.',
          'Otimização de queries PostgreSQL reduzindo tempo de resposta de 3s para 200ms.',
          'Implementação de cache distribuído com Redis para dados de sessão.',
        ],
      },
    ],
    education: [
      { id: 'edu-1', course: 'Engenharia de Computação', institution: 'UFMG', location: 'Belo Horizonte', period: '2019' },
    ],
    skills: [
      { id: 'sk-1', category: 'Linguagens', items: 'Java, Kotlin, SQL, Python' },
      { id: 'sk-2', category: 'Backend', items: 'Spring Boot, Spring Cloud, Hibernate, gRPC' },
      { id: 'sk-3', category: 'Banco de Dados', items: 'PostgreSQL, MongoDB, Redis, Elasticsearch' },
      { id: 'sk-4', category: 'DevOps', items: 'Docker, Kubernetes, AWS, Terraform' },
    ],
    projects: [
      { id: 'pj-1', name: 'Payment Gateway', technologies: 'Java, Spring Boot, Kafka, PostgreSQL', description: 'Gateway de pagamentos com suporte a PIX, cartão e boleto, processando R$50M mensais.', link: '' },
    ],
  },
  {
    header: {
      name: 'Mariana Costa Ferreira',
      title: 'UX/UI Designer',
      contacts: [
        { type: 'location', label: 'Localização', value: 'Florianópolis, SC - Brasil' },
        { type: 'email', label: 'Email', value: 'mariana.costa@email.com' },
        { type: 'linkedin', label: 'LinkedIn', value: 'marianacosta', href: 'https://linkedin.com/in/marianacosta' },
      ],
    },
    about: 'UX/UI Designer com 5 anos de experiência em produtos digitais. Foco em pesquisa com usuários, prototipação e design systems. Experiência em startups e empresas de grande porte, sempre buscando equilibrar necessidades do negócio com usabilidade.',
    experiences: [
      {
        id: 'exp-1',
        company: 'Nubank',
        role: 'Product Designer Pleno',
        period: '08/2022 - Presente',
        items: [
          'Redesign do fluxo de onboarding resultando em 25% de aumento na taxa de conversão.',
          'Condução de pesquisas qualitativas com mais de 100 usuários para validação de hipóteses.',
          'Manutenção e evolução do design system com tokens de acessibilidade WCAG 2.1 AA.',
        ],
      },
      {
        id: 'exp-2',
        company: 'RD Station',
        role: 'UI Designer Júnior',
        period: '02/2020 - 07/2022',
        items: [
          'Criação de interfaces para ferramentas de marketing automation usadas por 40k clientes.',
          'Prototipação em Figma com componentes reutilizáveis e auto-layout.',
          'Colaboração direta com desenvolvedores front-end para handoff e QA visual.',
        ],
      },
    ],
    education: [
      { id: 'edu-1', course: 'Design Digital', institution: 'UFSC', location: 'Florianópolis', period: '2020' },
    ],
    skills: [
      { id: 'sk-1', category: 'Design', items: 'Figma, Adobe XD, Sketch, Framer' },
      { id: 'sk-2', category: 'Pesquisa', items: 'Entrevistas, Testes de Usabilidade, Card Sorting, Heurísticas' },
      { id: 'sk-3', category: 'Prototipaçao', items: 'Wireframes, Mockups, Protótipos Interativos' },
      { id: 'sk-4', category: 'Extras', items: 'HTML, CSS, Design Tokens, Acessibilidade' },
    ],
    projects: [
      { id: 'pj-1', name: 'Design System Cosmos', technologies: 'Figma, Design Tokens, Storybook', description: 'Sistema de design unificado utilizado por 8 times de produto com mais de 200 componentes.', link: '' },
    ],
  },
  {
    header: {
      name: 'Lucas Pereira Mendes',
      title: 'DevOps Engineer',
      contacts: [
        { type: 'location', label: 'Localização', value: 'Curitiba, PR - Brasil' },
        { type: 'phone', label: 'Telefone', value: '(41) 98765-1234' },
        { type: 'email', label: 'Email', value: 'lucas.mendes@email.com' },
        { type: 'github', label: 'GitHub', value: 'lucasmendes', href: 'https://github.com/lucasmendes' },
      ],
    },
    about: 'DevOps Engineer com 4 anos de experiência em automação de infraestrutura e CI/CD. Especialista em Kubernetes e AWS, focado em reduzir custos operacionais e aumentar a confiabilidade de deploys.',
    experiences: [
      {
        id: 'exp-1',
        company: 'iFood',
        role: 'DevOps Engineer Pleno',
        period: '01/2023 - Presente',
        items: [
          'Gerenciamento de clusters Kubernetes com mais de 500 pods em produção.',
          'Redução de 40% nos custos de infraestrutura AWS com rightsizing e spot instances.',
          'Implementação de pipelines CI/CD com GitHub Actions para 30+ repositórios.',
        ],
      },
      {
        id: 'exp-2',
        company: 'Resultados Digitais',
        role: 'Analista de Infraestrutura',
        period: '06/2021 - 12/2022',
        items: [
          'Migração de aplicações on-premise para AWS com zero downtime.',
          'Automação de provisionamento com Terraform e Ansible.',
          'Monitoramento com Prometheus, Grafana e alertas via PagerDuty.',
        ],
      },
    ],
    education: [
      { id: 'edu-1', course: 'Redes de Computadores', institution: 'UTFPR', location: 'Curitiba', period: '2021' },
    ],
    skills: [
      { id: 'sk-1', category: 'Cloud', items: 'AWS, GCP, Azure' },
      { id: 'sk-2', category: 'Containers', items: 'Docker, Kubernetes, Helm, ArgoCD' },
      { id: 'sk-3', category: 'IaC', items: 'Terraform, Ansible, CloudFormation' },
      { id: 'sk-4', category: 'Observabilidade', items: 'Prometheus, Grafana, Datadog, ELK Stack' },
    ],
    projects: [
      { id: 'pj-1', name: 'Platform Engineering Toolkit', technologies: 'Terraform, Kubernetes, GitHub Actions', description: 'Plataforma interna de self-service para times de produto criarem ambientes com um clique.', link: '' },
    ],
  },
  {
    header: {
      name: 'Juliana Alves Rodrigues',
      title: 'Data Scientist',
      contacts: [
        { type: 'location', label: 'Localização', value: 'Rio de Janeiro, RJ - Brasil' },
        { type: 'email', label: 'Email', value: 'juliana.alves@email.com' },
        { type: 'github', label: 'GitHub', value: 'julianaalves', href: 'https://github.com/julianaalves' },
        { type: 'linkedin', label: 'LinkedIn', value: 'julianarodrigues', href: 'https://linkedin.com/in/julianarodrigues' },
      ],
    },
    about: 'Cientista de Dados com 3 anos de experiência em machine learning e análise preditiva. Mestrado em Estatística Computacional. Experiência em modelos de recomendação e NLP aplicados a e-commerce e fintech.',
    experiences: [
      {
        id: 'exp-1',
        company: 'Magazine Luiza',
        role: 'Data Scientist Pleno',
        period: '04/2023 - Presente',
        items: [
          'Desenvolvimento de modelo de recomendação que aumentou conversão em 18%.',
          'Pipeline de dados com Airflow processando 50GB diários de eventos de navegação.',
          'A/B testing de modelos com framework interno de experimentação.',
        ],
      },
      {
        id: 'exp-2',
        company: 'Stone Pagamentos',
        role: 'Analista de Dados',
        period: '01/2022 - 03/2023',
        items: [
          'Análise de churn com modelos de sobrevivência, reduzindo cancelamentos em 12%.',
          'Dashboards executivos com Metabase e consultas SQL otimizadas.',
          'Documentação de modelos e processos para compliance regulatório.',
        ],
      },
    ],
    education: [
      { id: 'edu-1', course: 'Mestrado em Estatística Computacional', institution: 'UFRJ', location: 'Rio de Janeiro', period: '2022' },
      { id: 'edu-2', course: 'Matemática Aplicada', institution: 'UERJ', location: 'Rio de Janeiro', period: '2020' },
    ],
    skills: [
      { id: 'sk-1', category: 'Linguagens', items: 'Python, R, SQL' },
      { id: 'sk-2', category: 'ML/AI', items: 'Scikit-learn, PyTorch, XGBoost, Hugging Face' },
      { id: 'sk-3', category: 'Dados', items: 'Pandas, Spark, Airflow, dbt' },
      { id: 'sk-4', category: 'Visualização', items: 'Matplotlib, Plotly, Metabase, Streamlit' },
    ],
    projects: [
      { id: 'pj-1', name: 'RecSys Engine', technologies: 'Python, PyTorch, FastAPI, Redis', description: 'Motor de recomendação em tempo real com collaborative filtering e content-based hybrid.', link: '' },
    ],
  },
  {
    header: {
      name: 'Pedro Henrique Lima',
      title: 'Desenvolvedor Full Stack',
      contacts: [
        { type: 'location', label: 'Localização', value: 'Porto Alegre, RS - Brasil' },
        { type: 'phone', label: 'Telefone', value: '(51) 99123-4567' },
        { type: 'email', label: 'Email', value: 'pedro.lima@email.com' },
        { type: 'github', label: 'GitHub', value: 'pedrolima', href: 'https://github.com/pedrolima' },
        { type: 'linkedin', label: 'LinkedIn', value: 'pedroh-lima', href: 'https://linkedin.com/in/pedroh-lima' },
      ],
    },
    about: 'Desenvolvedor Full Stack com 5 anos de experiência em aplicações web de alta performance. Domínio de React e Node.js, com vivência em arquitetura de microsserviços e integrações complexas.',
    experiences: [
      {
        id: 'exp-1',
        company: 'Delivery Much',
        role: 'Desenvolvedor Full Stack Sênior',
        period: '09/2022 - Presente',
        items: [
          'Desenvolvimento de plataforma white-label de delivery servindo 200+ cidades.',
          'Arquitetura de BFF (Backend for Frontend) com Node.js otimizando chamadas ao microserviços.',
          'Implementação de SSR com Next.js melhorando SEO e tempo de carregamento em 60%.',
        ],
      },
      {
        id: 'exp-2',
        company: 'Compasso UOL',
        role: 'Desenvolvedor Full Stack Pleno',
        period: '03/2020 - 08/2022',
        items: [
          'Desenvolvimento de APIs REST com Express.js e documentação Swagger.',
          'Integração com gateways de pagamento (Stripe, PagSeguro) para e-commerce.',
          'Mentoria de estagiários em boas práticas de código e arquitetura.',
        ],
      },
    ],
    education: [
      { id: 'edu-1', course: 'Sistemas de Informação', institution: 'PUCRS', location: 'Porto Alegre', period: '2020' },
    ],
    skills: [
      { id: 'sk-1', category: 'Frontend', items: 'React, Next.js, TypeScript, Tailwind CSS' },
      { id: 'sk-2', category: 'Backend', items: 'Node.js, Express, NestJS, Prisma' },
      { id: 'sk-3', category: 'Banco de Dados', items: 'PostgreSQL, MongoDB, Redis' },
      { id: 'sk-4', category: 'DevOps', items: 'Docker, GitHub Actions, Vercel, AWS' },
    ],
    projects: [
      { id: 'pj-1', name: 'Fintrack', technologies: 'Next.js, Prisma, PostgreSQL, Tailwind', description: 'App de controle financeiro pessoal com categorização automática e gráficos interativos.', link: '' },
    ],
  },
  {
    header: {
      name: 'Camila Souza Barbosa',
      title: 'Mobile Developer',
      contacts: [
        { type: 'location', label: 'Localização', value: 'Recife, PE - Brasil' },
        { type: 'email', label: 'Email', value: 'camila.barbosa@email.com' },
        { type: 'github', label: 'GitHub', value: 'camilabarbosa', href: 'https://github.com/camilabarbosa' },
        { type: 'linkedin', label: 'LinkedIn', value: 'camilasbarbosa', href: 'https://linkedin.com/in/camilasbarbosa' },
      ],
    },
    about: 'Desenvolvedora Mobile com 3 anos de experiência em React Native e Flutter. Foco em performance, animações fluidas e experiência nativa cross-platform. Publicou 8 apps nas lojas com mais de 500k downloads combinados.',
    experiences: [
      {
        id: 'exp-1',
        company: 'Jüssi',
        role: 'Mobile Developer Pleno',
        period: '05/2023 - Presente',
        items: [
          'Desenvolvimento de app de e-commerce com React Native para cliente com 2M de MAU.',
          'Implementação de push notifications segmentadas aumentando engajamento em 35%.',
          'Otimização de performance com Hermes engine e lazy loading de telas.',
        ],
      },
      {
        id: 'exp-2',
        company: 'In Loco (Incognia)',
        role: 'Desenvolvedora Mobile Júnior',
        period: '08/2021 - 04/2023',
        items: [
          'Desenvolvimento de SDK de geolocalização para Flutter com precisão de 3 metros.',
          'Integração de módulos nativos (Java/Kotlin e Swift) em projetos React Native.',
          'Testes de integração com Detox e testes unitários com Jest.',
        ],
      },
    ],
    education: [
      { id: 'edu-1', course: 'Análise e Desenvolvimento de Sistemas', institution: 'CESAR School', location: 'Recife', period: '2021' },
    ],
    skills: [
      { id: 'sk-1', category: 'Mobile', items: 'React Native, Flutter, Expo' },
      { id: 'sk-2', category: 'Linguagens', items: 'TypeScript, Dart, Kotlin, Swift' },
      { id: 'sk-3', category: 'Ferramentas', items: 'Firebase, CodePush, Fastlane, Detox' },
      { id: 'sk-4', category: 'Backend', items: 'Node.js, Supabase, GraphQL' },
    ],
    projects: [
      { id: 'pj-1', name: 'FitLog', technologies: 'React Native, Expo, Supabase, Zustand', description: 'App de treino com cronômetro, histórico de exercícios e sincronização entre dispositivos.', link: '' },
    ],
  },
  {
    header: {
      name: 'Thiago Nascimento Costa',
      title: 'Engenheiro de Dados',
      contacts: [
        { type: 'location', label: 'Localização', value: 'Campinas, SP - Brasil' },
        { type: 'phone', label: 'Telefone', value: '(19) 98765-8901' },
        { type: 'email', label: 'Email', value: 'thiago.costa@email.com' },
        { type: 'github', label: 'GitHub', value: 'thiagoncosta', href: 'https://github.com/thiagoncosta' },
      ],
    },
    about: 'Engenheiro de Dados com 4 anos de experiência em pipelines de dados em larga escala. Expertise em Spark, Airflow e arquiteturas lakehouse. Foco em qualidade de dados e governança para tomada de decisão.',
    experiences: [
      {
        id: 'exp-1',
        company: 'Mercado Livre',
        role: 'Engenheiro de Dados Pleno',
        period: '02/2023 - Presente',
        items: [
          'Desenvolvimento de pipelines batch e streaming processando 10TB diários com Spark e Kafka.',
          'Implementação de data quality checks com Great Expectations reduzindo incidentes em 70%.',
          'Modelagem dimensional de data warehouse para time de BI com 50+ analistas.',
        ],
      },
      {
        id: 'exp-2',
        company: 'Creditas',
        role: 'Analista de Dados',
        period: '07/2021 - 01/2023',
        items: [
          'Construção de ETLs com Airflow e dbt para consolidação de dados financeiros.',
          'Desenvolvimento de dashboards operacionais com Looker e SQL avançado.',
          'Automação de relatórios regulatórios para Banco Central com Python.',
        ],
      },
    ],
    education: [
      { id: 'edu-1', course: 'Engenharia da Computação', institution: 'UNICAMP', location: 'Campinas', period: '2021' },
    ],
    skills: [
      { id: 'sk-1', category: 'Processamento', items: 'Spark, Kafka, Flink, Airflow' },
      { id: 'sk-2', category: 'Linguagens', items: 'Python, Scala, SQL' },
      { id: 'sk-3', category: 'Storage', items: 'Delta Lake, S3, BigQuery, Redshift' },
      { id: 'sk-4', category: 'Ferramentas', items: 'dbt, Great Expectations, Terraform, Docker' },
    ],
    projects: [
      { id: 'pj-1', name: 'DataQuality Hub', technologies: 'Python, Great Expectations, Airflow, Streamlit', description: 'Plataforma de monitoramento de qualidade de dados com alertas automáticos e dashboards de cobertura.', link: '' },
    ],
  },
]

function getRandomSampleResume(): ResumeData {
  const index = Math.floor(Math.random() * SAMPLE_RESUMES.length)
  return SAMPLE_RESUMES[index]
}

export { SAMPLE_RESUMES, getRandomSampleResume }
