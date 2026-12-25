export const links = {
  email: "mailto:cauegrassi7@gmail.com",
  linkedin: "https://www.linkedin.com/in/caue-grassi/",
  github: "https://github.com/CaueGrassi7",
  thesis: "https://repositorio.ufu.br/handle/123456789/49570",
  thesisCode: "https://github.com/CaueGrassi7/skin-lesion-thermal-cnn",
  mizukage: "https://mizukage.com.br/app",
};

const repo = (name: string) => `https://github.com/CaueGrassi7/${name}`;

/** AUC values as reported in the thesis repository README, in display order. */
export const aucRanges = [
  { from: 0.45, to: 0.49 },
  { from: 0.48, to: 0.54 },
  { from: 0.66, to: 0.66, best: true },
];

const en = {
  lang: "en",
  metaTitle: "Caue Grassi, Full Stack Developer",
  metaDescription:
    "Full stack developer in Brazil building web and mobile products with React, Next.js, React Native, FastAPI and Spring Boot. Open to remote roles.",
  nav: { label: "Main", work: "Work", experience: "Experience", contact: "Contact" },
  languageLabel: "Language",
  headline: "I build the API, the web app and the mobile app.",
  intro:
    "I’m Caue Grassi, a full stack developer in Brazil. I take products from the database schema to the screen, and I’m open to remote roles on international teams.",
  facts: [
    ["Working at", "Gward and Valoriza Agro"],
    ["Degree", "B.Sc. in Computer Science, Federal University of Uberlândia, 2026"],
    ["Based in", "Uberlândia, Brazil (UTC−3)"],
    ["Languages", "Portuguese and English"],
  ],
  emailMe: "Email me",
  mizukage: {
    lead: "The system a koi farm uses to run its fish, ponds, water quality and sales.",
    body: [
      "Web and mobile share one TypeScript package for business rules, so a fish is classified the same way on both. Recording a sale updates the fish and the books in a single Postgres transaction, and row-level security keeps each farm’s data separate.",
      "It also calculates how much life a pond can support, from biomass, flow and ammonia, and tells the farmer what to fix. Each fish has a public page that buyers can open from a QR code.",
    ],
    visit: "Visit mizukage.com.br",
    imageAlt: "Koi Manager product page, with a demo farm panel counting fish, ponds, customers and tasks",
    architecture: {
      title: "One set of rules behind both apps",
      apps: [["Web app", "Next.js"], ["Mobile app", "React Native, Expo"]],
      core: ["Shared core", "Size classes, water chemistry and validation in TypeScript"],
      platform: ["Supabase", "Postgres with row-level security, sign-in and photo storage"],
    },
    ammonia: {
      title: "Try one of its calculations",
      text: "The same ammonia reading can be harmless or deadly, depending on the water. This is the formula the app uses (Emerson et al., 1975).",
      ph: "pH",
      temperature: "Temperature",
      result: "of the ammonia is in the form that is toxic to fish",
      chart: "Toxic share of ammonia by pH, at the chosen temperature",
    },
  },
  thesis: {
    title: "Skin lesions in thermal video",
    lead: "My thesis asked whether the way skin rewarms after cooling can tell a benign lesion from a malignant one.",
    body: [
      "There is a signal, and it is modest. Three different models reached the same result, which pointed to the number of patients, about 93, as the limit rather than the architecture.",
      "Labels came from biopsies, and no patient appeared in both training and test data. The experiments that failed are reported too.",
    ],
    read: "Read the thesis",
    code: "View the code",
    chartTitle: "How well each approach separated benign from malignant lesions (AUC)",
    chartRows: [
      { label: "Single thermal frame", value: "0.45 to 0.49" },
      { label: "CNN trained from scratch", value: "0.48 to 0.54" },
      { label: "Best models", value: "0.66" },
    ],
    chartNote: "The vertical line marks 0.50, the same as guessing. The axis runs from 0.40 to 0.80.",
  },
  cifria: {
    lead: "A personal finance app that starts from the bank statement you already have. In development.",
    body: "Imported transactions wait in a staging area until you approve them. AI can suggest a category, but only when you ask it to. The app also reminds you of bills before they are due.",
    steps: [
      ["Upload", "a statement in PDF, OFX, QIF, CSV or XLSX."],
      ["Review", "each transaction and catch duplicates."],
      ["Categorize", "by hand or with an AI suggestion."],
      ["Apply", "what you approved to your accounts."],
    ],
  },
  moreProjects: "More projects",
  otherProjects: [
    {
      name: "LeafLens AI",
      text: "Detects plant diseases across several species with a single MobileNetV2 model, and rejects photos it is not confident about.",
      stack: "TensorFlow, FastAPI, Next.js",
      href: repo("leaflens-ai"),
    },
    {
      name: "Smart Crop Prediction",
      text: "Recommends one of 22 crops from soil nutrients and climate data.",
      stack: "scikit-learn, FastAPI, Next.js",
      href: repo("smart-crop-prediction"),
    },
    {
      name: "VRPTW-GA",
      text: "A genetic algorithm for routing vehicles under delivery time windows, tested on the 100-customer Solomon benchmarks.",
      stack: "Python",
      href: repo("ga-vrptw"),
    },
  ],
  routesAlt: "Map of the routes the algorithm found for benchmark C101: 10 vehicles serving 100 customers from one depot",
  skillsTitle: "What I work with",
  skills: [
    ["Backend", "Python, FastAPI, Java, Spring Boot, Odoo"],
    ["Web and mobile", "TypeScript, React, Next.js, React Native"],
    ["Data and infrastructure", "PostgreSQL, Supabase, Docker, Git"],
    ["Machine learning", "PyTorch, TensorFlow, scikit-learn"],
  ],
  experience: "Experience",
  jobs: [
    {
      place: "Gward",
      from: "2026-04",
      to: "2026-12",
      role: "Full Stack Developer",
      dates: "April 2026 to present",
      text: "Cross-platform mobile app in React Native, web interfaces in React and Next.js, and backend services on Supabase.",
    },
    {
      place: "Valoriza Agro",
      from: "2025-09",
      to: "2026-12",
      role: "Full Stack Developer",
      dates: "September 2025 to present",
      text: "REST APIs for the company CRM in Python and FastAPI, the institutional portal in Next.js, and mobile development in React Native.",
    },
    {
      place: "Nacional",
      from: "2026-10",
      to: "2026-12",
      role: "Odoo and Python Developer, freelance",
      dates: "October to December 2026",
      text: "Odoo 19 module that imports Brazilian tax and payroll payment slips from PDF, links each one to the client’s task, emails it and tracks the due date. Includes a Dockerized Tesseract OCR service for scanned files, with human review when a reading is in doubt, and more than 130 automated tests.",
    },
    {
      place: "IF Goiano, Projeto Pastejo",
      from: "2024-09",
      to: "2025-08",
      role: "Back-End Developer, CNPq scholarship",
      dates: "September 2024 to August 2025",
      text: "Livestock data services in Java and Spring Boot, with PostgreSQL query design and performance tuning.",
    },
  ],
  resume: {
    link: "Resume",
    title: "Resume",
    text: "Two pages with my experience, education and projects.",
    download: "Download PDF",
    open: "Open in the browser",
    file: "/caue-grassi-resume.pdf",
    pages: [
      { src: "/resume-1.png", alt: "First page of the resume: summary, education, languages and current jobs" },
      { src: "/resume-2.png", alt: "Second page of the resume: earlier jobs and projects" },
    ],
    other: { text: "Versão em português", href: "/caue-grassi-curriculo.pdf", lang: "pt-BR" },
  },
  contact: {
    title: "Hiring for a remote team?",
    text: "Tell me what you’re building and where you need help.",
  },
};

export type Content = typeof en;

const pt: Content = {
  lang: "pt-BR",
  metaTitle: "Caue Grassi, Desenvolvedor Full Stack",
  metaDescription:
    "Desenvolvedor full stack em Uberlândia. Produtos web e mobile com React, Next.js, React Native, FastAPI e Spring Boot. Aberto a vagas remotas.",
  nav: { label: "Principal", work: "Projetos", experience: "Experiência", contact: "Contato" },
  languageLabel: "Idioma",
  headline: "Eu desenvolvo a API, o sistema web e o app.",
  intro:
    "Sou Caue Grassi, desenvolvedor full stack. Levo produtos do modelo de dados até a tela, e estou aberto a vagas remotas no Brasil e no exterior.",
  facts: [
    ["Onde trabalho", "Gward e Valoriza Agro"],
    ["Formação", "Bacharelado em Ciência da Computação, UFU, 2026"],
    ["Onde moro", "Uberlândia, Minas Gerais (UTC−3)"],
    ["Idiomas", "Português e inglês"],
  ],
  emailMe: "Enviar e-mail",
  mizukage: {
    lead: "O sistema que um criadouro de koi usa para cuidar dos peixes, dos lagos, da qualidade da água e das vendas.",
    body: [
      "Web e mobile compartilham um pacote TypeScript com as regras de negócio, então um peixe é classificado do mesmo jeito nos dois. Registrar uma venda atualiza o peixe e o financeiro em uma única transação no Postgres, e o Row Level Security mantém separados os dados de cada criadouro.",
      "O sistema também calcula quanta vida um lago suporta, a partir de biomassa, vazão e amônia, e diz ao criador o que corrigir. Cada peixe tem uma página pública, que o comprador abre por QR code.",
    ],
    visit: "Visitar mizukage.com.br",
    imageAlt: "Página do Koi Manager, com o painel de uma fazenda de demonstração: peixes, lagos, clientes e tarefas",
    architecture: {
      title: "As mesmas regras por trás dos dois apps",
      apps: [["App web", "Next.js"], ["App mobile", "React Native, Expo"]],
      core: ["Núcleo compartilhado", "Classes de tamanho, química da água e validação em TypeScript"],
      platform: ["Supabase", "Postgres com Row Level Security, login e armazenamento de fotos"],
    },
    ammonia: {
      title: "Experimente um dos cálculos",
      text: "A mesma leitura de amônia pode ser inofensiva ou letal, dependendo da água. Esta é a fórmula que o app usa (Emerson et al., 1975).",
      ph: "pH",
      temperature: "Temperatura",
      result: "da amônia está na forma tóxica para os peixes",
      chart: "Parcela tóxica da amônia por pH, na temperatura escolhida",
    },
  },
  thesis: {
    title: "Lesões de pele em vídeo térmico",
    lead: "Meu TCC investigou se a forma como a pele reaquece depois de resfriada permite distinguir uma lesão benigna de uma maligna.",
    body: [
      "Existe um sinal, e ele é modesto. Três modelos diferentes chegaram ao mesmo resultado, o que indicou que o limite era o número de pacientes, cerca de 93, e não a arquitetura.",
      "Os rótulos vieram de biópsias, e nenhum paciente apareceu ao mesmo tempo no treino e no teste. Os experimentos que não deram certo também estão relatados.",
    ],
    read: "Ler o TCC",
    code: "Ver o código",
    chartTitle: "Quanto cada abordagem separou lesões benignas de malignas (AUC)",
    chartRows: [
      { label: "Um único quadro térmico", value: "0,45 a 0,49" },
      { label: "CNN treinada do zero", value: "0,48 a 0,54" },
      { label: "Melhores modelos", value: "0,66" },
    ],
    chartNote: "A linha vertical marca 0,50, o mesmo que chutar. O eixo vai de 0,40 a 0,80.",
  },
  cifria: {
    lead: "Um app de finanças pessoais que parte do extrato que você já tem. Em desenvolvimento.",
    body: "As transações importadas ficam em espera até você aprovar. A IA pode sugerir uma categoria, mas só quando você pede. O app também lembra você das contas antes do vencimento.",
    steps: [
      ["Envie", "um extrato em PDF, OFX, QIF, CSV ou XLSX."],
      ["Revise", "cada transação e encontre duplicadas."],
      ["Categorize", "à mão ou com uma sugestão da IA."],
      ["Aplique", "às suas contas o que você aprovou."],
    ],
  },
  moreProjects: "Outros projetos",
  otherProjects: [
    {
      name: "LeafLens AI",
      text: "Detecta doenças em plantas de várias espécies com um único modelo MobileNetV2 e recusa fotos em que não tem confiança.",
      stack: "TensorFlow, FastAPI, Next.js",
      href: repo("leaflens-ai"),
    },
    {
      name: "Smart Crop Prediction",
      text: "Recomenda uma entre 22 culturas a partir dos nutrientes do solo e de dados de clima.",
      stack: "scikit-learn, FastAPI, Next.js",
      href: repo("smart-crop-prediction"),
    },
    {
      name: "VRPTW-GA",
      text: "Algoritmo genético para roteamento de veículos com janelas de tempo, testado nas instâncias de Solomon com 100 clientes.",
      stack: "Python",
      href: repo("ga-vrptw"),
    },
  ],
  routesAlt: "Mapa das rotas que o algoritmo encontrou para a instância C101: 10 veículos atendendo 100 clientes a partir de um depósito",
  skillsTitle: "Com o que trabalho",
  skills: [
    ["Backend", "Python, FastAPI, Java, Spring Boot, Odoo"],
    ["Web e mobile", "TypeScript, React, Next.js, React Native"],
    ["Dados e infraestrutura", "PostgreSQL, Supabase, Docker, Git"],
    ["Machine learning", "PyTorch, TensorFlow, scikit-learn"],
  ],
  experience: "Experiência",
  jobs: [
    {
      place: "Gward",
      from: "2026-04",
      to: "2026-12",
      role: "Desenvolvedor Full Stack",
      dates: "Abril de 2026 até hoje",
      text: "App mobile multiplataforma em React Native, interfaces web em React e Next.js e serviços de backend no Supabase.",
    },
    {
      place: "Valoriza Agro",
      from: "2025-09",
      to: "2026-12",
      role: "Desenvolvedor Full Stack",
      dates: "Setembro de 2025 até hoje",
      text: "APIs REST do CRM da empresa em Python e FastAPI, portal institucional em Next.js e desenvolvimento mobile em React Native.",
    },
    {
      place: "Nacional",
      from: "2026-10",
      to: "2026-12",
      role: "Desenvolvedor Odoo e Python, freelancer",
      dates: "Outubro a dezembro de 2026",
      text: "Módulo Odoo 19 que importa guias de FGTS Digital e DARF/DCTFWeb em PDF, vincula cada uma à tarefa do cliente, envia por e-mail e acompanha o vencimento. Inclui um serviço de OCR com Tesseract e Docker para guias escaneadas, com revisão humana em caso de dúvida, e mais de 130 testes automatizados.",
    },
    {
      place: "IF Goiano, Projeto Pastejo",
      from: "2024-09",
      to: "2025-08",
      role: "Desenvolvedor Back-End, bolsista CNPq",
      dates: "Setembro de 2024 a agosto de 2025",
      text: "Serviços de dados da pecuária em Java e Spring Boot, com modelagem de consultas e otimização de desempenho no PostgreSQL.",
    },
  ],
  resume: {
    link: "Currículo",
    title: "Currículo",
    text: "Duas páginas com minha experiência, formação e projetos.",
    download: "Baixar PDF",
    open: "Abrir no navegador",
    file: "/caue-grassi-curriculo.pdf",
    pages: [
      { src: "/curriculo-1.png", alt: "Primeira página do currículo: resumo, formação, idiomas e empregos atuais" },
      { src: "/curriculo-2.png", alt: "Segunda página do currículo: experiências anteriores e projetos" },
    ],
    other: { text: "English version", href: "/caue-grassi-resume.pdf", lang: "en" },
  },
  contact: {
    title: "Tem uma vaga no seu time?",
    text: "Me conte o que vocês estão construindo e onde precisam de ajuda.",
  },
};

export const content = { en, pt };
