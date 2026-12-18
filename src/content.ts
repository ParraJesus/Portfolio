// Todo el texto del sitio vive aquí, en inglés (por defecto) y en español.
// Reglas: sin frases melosas, sin nombrar a la empresa actual ni a sus clientes,
// sin CV ni tesis. El enfoque es lo que aporto a una empresa.

export type Lang = 'en' | 'es'

export const persona = {
  nombre: 'Gabriel Parra Dugarte',
  nombreCorto: 'Gabriel Parra',
  lineas: ['Gabriel', 'Parra Dugarte'],
  correo: 'jesusparrad712@gmail.com',
  telefono: { visible: '+57 317 561 8190', href: 'tel:+573175618190' },
  linkedin: 'https://www.linkedin.com/in/gabriel-parra-dugarte/',
  github: 'https://github.com/ParraJesus',
}

export const enlacesExternos = [
  { nombre: 'LinkedIn', url: 'https://www.linkedin.com/in/gabriel-parra-dugarte/' },
  { nombre: 'GitHub', url: 'https://github.com/ParraJesus' },
  { nombre: 'ArtStation', url: 'https://www.artstation.com/jesusparra' },
  { nombre: 'itch.io', url: 'https://lonelylighthouse.itch.io/' },
  { nombre: 'CGTrader', url: 'https://www.cgtrader.com/gabrielparra' },
  { nombre: 'MENTA', url: 'https://app.ourmenta.com/' },
]

type Item = { nombre: string; detalle: string }
type Cert = { nombre: string; emisor: string; anio: string }
export type Icono = 'auto' | 'cloud' | 'data' | 'code' | 'net' | 'compass'

const es = {
  meta: {
    title: 'Gabriel Parra Dugarte | Ingeniero full stack para el sector financiero',
    description:
      'Ingeniero de software full stack. Integraciones seguras, reportes automáticos y aplicaciones en producción para empresas del sector financiero.',
  },
  ui: {
    skip: 'Saltar al contenido',
    nav: 'Secciones',
    menu: 'Menú',
    close: 'Cerrar',
    cta: 'Hablemos',
    newTab: '(abre en otra pestaña)',
    langLabel: 'Idioma',
    backTop: 'Volver arriba',
    siteSections: 'Secciones del sitio',
    links: 'Enlaces',
    contact: 'Contacto',
  },
  ciudad: 'Bogotá, Colombia',
  reloj: 'Bogotá, CO',
  rol: 'Ingeniero de software full stack para el sector financiero',
  rolCorto: 'Ingeniero de software full stack',
  resumen:
    'Software que reemplaza procesos manuales y conecta sistemas, listo para producción.',
  heroLabel: 'Presentación',
  verResultados: 'Ver resultados',
  etapasLabel: 'Cómo llevo un proyecto, de principio a fin',
  etapas: ['Requisitos', 'Diseño', 'Desarrollo', 'Pruebas', 'Despliegue', 'Monitoreo'],
  etapasDetalle: [
    'Del problema de negocio a un alcance claro.',
    'Arquitectura y flujos definidos antes de escribir código.',
    'Código tipado, legible y fácil de mantener.',
    'Pruebas automáticas que protegen cada cambio.',
    'Publicación automatizada, sin pasos manuales.',
    'Métricas y alertas para actuar antes que el usuario lo note.',
  ],

  secciones: [
    { id: 'sobre', nombre: 'Sobre mí' },
    { id: 'tareas', nombre: 'Lo que aporto' },
    { id: 'produccion', nombre: 'En producción' },
    { id: 'habilidades', nombre: 'Herramientas' },
    { id: 'proyectos', nombre: 'Proyectos' },
    { id: 'experiencia', nombre: 'Experiencia' },
  ],

  sobreTitulo: 'Sobre mí',
  // Solo el tramo marcado con true va en azul.
  sobreMi: [
    ['Diseño y construyo software para el sector financiero que ', false],
    ['reemplaza procesos manuales y conecta sistemas aislados', true],
    ['. Parto de entender cómo opera el negocio, para que la solución resuelva el problema real y no solo el requerimiento. Integro la IA en mi flujo de trabajo con criterio de ingeniería: agentes, asistentes y automatizaciones que aceleran el desarrollo sin sacrificar calidad ni seguridad. Cada solución llega a producción con despliegue automatizado, monitoreo y alertas, lista para crecer sin rehacerse.', false],
  ] as [string, boolean][],

  torre: {
    titulo: 'Lo que aporto',
    meta: 'pisos',
    intro: 'Cada piso es algo que una empresa gana con mi trabajo.',
    hint: 'Desplázate para construir',
    listo: 'Edificio completo',
    figura: 'Edificio de diez pisos en un parque; cada piso es algo que aporto a un equipo',
    irA: 'Ir al piso',
    pisos: [
      { nombre: 'Requisitos claros', detalle: 'Traduzco lo que pide el negocio en algo que el equipo puede construir.' },
      { nombre: 'Arquitectura', detalle: 'Propongo soluciones que crecen sin rehacerse.' },
      { nombre: 'Backend', detalle: 'APIs y servicios estables y documentados en Java, C# y Python.' },
      { nombre: 'Frontend', detalle: 'Interfaces en React y Angular, pensadas para quien las usa a diario.' },
      { nombre: 'Integraciones y datos', detalle: 'Conecto centrales de riesgo, archivos regulatorios y procesos ETL.' },
      { nombre: 'Pruebas', detalle: 'Reviso cada cambio para que no rompa lo que ya funciona.' },
      { nombre: 'Despliegue', detalle: 'CI/CD con Docker y GitHub Actions, para que publicar deje de ser un riesgo.' },
      { nombre: 'Monitoreo', detalle: 'Detecto los fallos antes que el usuario.' },
      { nombre: 'Automatización', detalle: 'Reportes que pasan de una semana a minutos y RPA con Automation Anywhere.' },
      { nombre: 'Ingeniería de IA', detalle: 'Integro IA en los procesos del negocio y en el flujo de desarrollo, con agentes, asistentes conectados a datos reales y herramientas que aceleran al equipo.' },
    ] as Item[],
  },

  produccion: {
    titulo: 'En producción',
    meta: (n: number) => `${n} sitios publicados`,
    intro: 'Sistemas que hoy están en uso. Tecnologías: React, TypeScript, Vite, Docker, CI/CD, DNS y certificados SSL, AWS y Windows Server.',
    items: [
      { nombre: 'MENTA · Landing', detalle: 'Página de descarga de la app', destino: 'descargas.ourmenta.com', url: 'https://descargas.ourmenta.com' },
      { nombre: 'MENTA · App web', detalle: 'Aplicación para estudiantes', destino: 'app.ourmenta.com', url: 'https://app.ourmenta.com' },
      { nombre: 'MENTA · Dashboard', detalle: 'Analítica para Bienestar Universitario', destino: 'dashboard.ourmenta.com', url: 'https://dashboard.ourmenta.com' },
      { nombre: "Minis Don't Discard", detalle: 'Juego web · NASA Space Apps 2026', destino: 'minis-dont-discard.ourmenta.com', url: 'https://minis-dont-discard.ourmenta.com' },
      { nombre: 'AquiLab', detalle: 'Sitio web', destino: 'byaquilab.com', url: 'https://byaquilab.com' },
      { nombre: 'Servicios financieros', detalle: 'Core bancario e integraciones', destino: 'AWS' },
      { nombre: 'Reportes para clientes', detalle: 'Reportes automáticos', destino: 'Windows Server' },
    ] as { nombre: string; detalle: string; destino: string; url?: string }[],
  },

  habilidades: {
    titulo: 'Herramientas',
    meta: (n: number) => `${n} herramientas`,
    intro: 'Las que uso en proyectos reales.',
    grupoLabel: (a: string) => `Herramientas de ${a}`,
    grupos: [
      { area: 'Backend', items: ['Java', 'Spring Boot', 'Maven', 'C#', 'ASP.NET Core', 'Razor Pages', 'Entity Framework', 'Python', 'FastAPI', 'REST', 'SOAP', 'XML', 'Microservicios', 'API Gateway', 'Go'] },
      { area: 'Frontend', items: ['React', 'TypeScript', 'Vite', 'Angular', 'Vue', 'JavaScript'] },
      { area: 'Datos', items: ['PostgreSQL', 'SQL Server', 'MySQL', 'MongoDB', 'DynamoDB', 'Elasticsearch', 'Oracle', 'SQL', 'PL/SQL', 'ETL/ELT', 'BigQuery'] },
      { area: 'Nube y DevOps', items: ['AWS (EC2, Lightsail, Lambda, S3, SQS, API Gateway, CloudWatch)', 'Google Cloud', 'Docker', 'Docker Compose', 'GitHub Actions', 'Jenkins', 'DNS y SSL'] },
      { area: 'Sistemas y pruebas', items: ['Windows Server', 'Linux', 'PowerShell', 'Bash', 'JUnit', 'Mockito', 'Postman', 'RabbitMQ'] },
      { area: 'Automatización e IA', items: ['Automation Anywhere (RPA)', 'Agentes de IA', 'MCP', 'Claude Code', 'GitHub Copilot', 'Jira', 'Ágil', 'OpenAPI'] },
    ],
  },

  proyectos: {
    titulo: 'Proyectos',
    meta: (n: number) => `${n} proyectos`,
    nota: 'Los proyectos del sector financiero se muestran sin nombres de clientes ni datos reales.',
    items: [
      { contexto: 'Sector financiero', titulo: 'Reportes regulatorios', texto: 'De una semana de trabajo manual a minutos, con XML, Excel y archivos planos listos para el regulador.', stack: 'Python · SQL · PL/SQL · XML' },
      { contexto: 'Sector financiero', titulo: 'Core bancario de crédito', texto: 'Hipotecario, leasing y consumo en un solo sistema, refactorizado hacia API Gateway para crecer sin rehacerse.', stack: 'C# · ASP.NET Core · Entity Framework · SQL Server · PostgreSQL' },
      { contexto: 'Sector financiero', titulo: 'Centrales de riesgo', texto: 'Consultas y validaciones automáticas con firmas digitales y OTP, sin pasos manuales.', stack: 'Java · Spring Boot · SOAP · XML · JUnit · Mockito' },
      { contexto: 'Sector financiero', titulo: 'Dashboards y reportes', texto: 'Los indicadores de una fiduciaria en un tablero, y reportes con gráficas que se generan solos.', stack: 'ASP.NET · Angular · Python · SQL' },
      { contexto: 'Sector financiero', titulo: 'Agentes de IA', texto: 'Agentes dentro del core y un chatbot sobre MCP que responde con datos del sistema.', stack: 'MCP · APIs REST' },
      { contexto: 'Sector público', titulo: 'Entidades territoriales', texto: 'Servicios tributarios y municipales expuestos como APIs que otras entidades pueden consumir.', stack: 'Java · Spring Boot · Python · OpenAPI' },
      { contexto: 'Universidad del Cauca', titulo: 'Sistema de Puntos', texto: 'El trámite de puntos salariales de profesores pasa de papel a un flujo por roles hasta el consejo universitario.', stack: 'Java · Spring Boot · Angular · PostgreSQL · Docker · GitHub Actions' },
      { contexto: 'Universidad del Cauca', titulo: 'Gestor documental', texto: 'Versiones, búsqueda y permisos por rol para que cada persona encuentre solo lo que le corresponde.', stack: 'Spring Boot · React · MongoDB · MySQL · Elasticsearch · RabbitMQ' },
      { contexto: 'Hackathon → Unicauca', titulo: 'MENTA', texto: 'Monitoreo anónimo de salud mental estudiantil, con más de 50 usuarios en el primer mes.', stack: 'React · TypeScript · Vite · FastAPI' },
    ] as { contexto: string; titulo: string; texto: string; stack: string }[],
  },

  experiencia: {
    titulo: 'Experiencia',
    meta: '2025 — 2026',
    formacion: 'Ingeniería de Sistemas, Universidad del Cauca.',
    items: [
      { fechas: 'nov 2026 – dic 2026', cargo: 'Coordinador de Tecnología', lugar: 'Firma de riesgo financiero y fintech', logros: ['Coordiné al equipo de desarrollo y armé propuestas técnicas.', 'Seguí programando las soluciones que proponía.'] },
      { fechas: 'abr 2026 – nov 2026', cargo: 'Software Developer', lugar: 'Firma de riesgo financiero y fintech', logros: ['Core bancario, integraciones con centrales y reportes regulatorios.', 'Despliegue y monitoreo en AWS y Windows Server.'] },
      { fechas: 'nov 2025 – dic 2025', cargo: 'Full Stack & DevOps Engineer', lugar: 'Universidad del Cauca · Sistema de Puntos', logros: ['Pipeline CI/CD con GitHub Actions, Docker y Docker Compose.'] },
      { fechas: 'ago 2025 – abr 2026', cargo: 'Full Stack Engineer', lugar: 'Universidad del Cauca · Gestor documental', logros: ['Requisitos con usuarios; microservicios Spring Boot y React.'] },
    ] as { fechas: string; cargo: string; lugar: string; logros: string[] }[],
  },

  certificaciones: {
    titulo: 'Certificaciones',
    meta: (n: number) => `${n} certificados · 2025–2026`,
    idioma: 'Inglés C1 · EF SET',
    unidad: (n: number) => (n === 1 ? '1 certificado' : `${n} certificados`),
    grupos: [
      { area: 'Automatización', icono: 'auto', items: [{ nombre: 'Essentials Automation Professional', emisor: 'Automation Anywhere', anio: '2026' }] },
      { area: 'Nube', icono: 'cloud', items: [
        { nombre: 'Data Engineering, Big Data & ML on GCP', emisor: 'Google Cloud', anio: '2026' },
        { nombre: 'AWS Fundamentals', emisor: 'AWS', anio: '2026' },
        { nombre: 'Google Cloud Fundamentals', emisor: 'Google Cloud', anio: '2025' },
      ] },
      { area: 'Datos', icono: 'data', items: [
        { nombre: 'Google Data Analytics', emisor: 'Google', anio: '2026' },
        { nombre: 'Análisis exploratorio en Python', emisor: 'SENA', anio: '2025' },
      ] },
      { area: 'Desarrollo', icono: 'code', items: [{ nombre: 'Full Stack con Spring Boot y Angular', emisor: 'DevSenior Code', anio: '2025' }] },
      { area: 'Redes', icono: 'net', items: [{ nombre: 'Introduction to Networks · SRWE', emisor: 'Cisco Networking Academy', anio: '2025' }] },
      { area: 'Gestión', icono: 'compass', items: [{ nombre: 'Resolución de problemas y toma de decisiones', emisor: 'UC Irvine', anio: '2025' }] },
    ] as { area: string; icono: Icono; items: Cert[] }[],
  },

  contacto: {
    titulo: 'Hablemos',
    intro: '¿Un sistema por construir, datos por integrar o un proceso por automatizar? Escríbeme.',
    copiar: 'Copiar correo',
    copiado: 'Correo copiado',
    telefono: 'Teléfono',
    nombre: 'Nombre',
    correo: 'Correo',
    mensaje: 'Mensaje',
    enviar: 'Enviar mensaje',
    abriendo: 'Preparando…',
    listo: 'Abierto en tu correo',
    error: 'Completa nombre, un correo válido y el mensaje.',
    fallback: (c: string) => `Si no se abrió tu correo, escríbeme a ${c}.`,
    asunto: (n: string) => `Contacto desde el portafolio: ${n}`,
  },
  footer: { sector: 'Sector financiero' },
}

export type Content = typeof es

const en: Content = {
  meta: {
    title: 'Gabriel Parra Dugarte | Full stack engineer for financial services',
    description:
      'Full stack software engineer. Secure integrations, automated reporting and production applications for companies in financial services.',
  },
  ui: {
    skip: 'Skip to content',
    nav: 'Sections',
    menu: 'Menu',
    close: 'Close',
    cta: "Let's talk",
    newTab: '(opens in a new tab)',
    langLabel: 'Language',
    backTop: 'Back to top',
    siteSections: 'Site sections',
    links: 'Links',
    contact: 'Contact',
  },
  ciudad: 'Bogotá, Colombia',
  reloj: 'Bogotá, CO',
  rol: 'Full stack software engineer for financial services',
  rolCorto: 'Full stack software engineer',
  resumen:
    'Software that replaces manual processes and connects systems, built for production.',
  heroLabel: 'Introduction',
  verResultados: 'See results',
  etapasLabel: 'How I take a project from start to finish',
  etapas: ['Requirements', 'Design', 'Build', 'Testing', 'Deployment', 'Monitoring'],
  etapasDetalle: [
    'From a business problem to a clear scope.',
    'Architecture and flows settled before writing code.',
    'Typed, readable code that is easy to maintain.',
    'Automated tests that guard every change.',
    'Automated releases, no manual steps.',
    'Metrics and alerts to act before users notice.',
  ],

  secciones: [
    { id: 'sobre', nombre: 'About' },
    { id: 'tareas', nombre: 'What I bring' },
    { id: 'produccion', nombre: 'In production' },
    { id: 'habilidades', nombre: 'Tools' },
    { id: 'proyectos', nombre: 'Projects' },
    { id: 'experiencia', nombre: 'Experience' },
  ],

  sobreTitulo: 'About',
  sobreMi: [
    ['I design and build software for financial services that ', false],
    ['replaces manual processes and connects isolated systems', true],
    ['. I start from how the business actually operates, so the solution solves the real problem, not just the stated requirement. I bring AI into my workflow with an engineer’s discipline: agents, assistants and automations that speed up delivery without compromising quality or security. Every solution reaches production with automated deployment, monitoring and alerts, ready to grow without a rebuild.', false],
  ],

  torre: {
    titulo: 'What I bring',
    meta: 'floors',
    intro: 'Each floor is something a company gains from my work.',
    hint: 'Scroll to build',
    listo: 'Building complete',
    figura: 'A ten-storey building in a park; each floor is something I bring to a team',
    irA: 'Go to floor',
    pisos: [
      { nombre: 'Clear requirements', detalle: 'I turn what the business asks for into something the team can build.' },
      { nombre: 'Architecture', detalle: 'I design solutions that grow without being rebuilt.' },
      { nombre: 'Backend', detalle: 'Stable, documented APIs and services in Java, C# and Python.' },
      { nombre: 'Frontend', detalle: 'React and Angular interfaces, designed for the people who use them every day.' },
      { nombre: 'Integrations and data', detalle: 'I connect credit bureaus, regulatory files and ETL processes.' },
      { nombre: 'Testing', detalle: 'Every change is checked so it doesn’t break what already works.' },
      { nombre: 'Deployment', detalle: 'CI/CD with Docker and GitHub Actions, so shipping stops being a risk.' },
      { nombre: 'Monitoring', detalle: 'I catch failures before users do.' },
      { nombre: 'Automation', detalle: 'Reports that go from a week to minutes, and RPA with Automation Anywhere.' },
      { nombre: 'AI engineering', detalle: 'I bring AI into business processes and the development workflow: agents, assistants wired to real data and tools that speed up the team.' },
    ],
  },

  produccion: {
    titulo: 'In production',
    meta: (n: number) => `${n} live sites`,
    intro: 'Systems in use today. Technologies: React, TypeScript, Vite, Docker, CI/CD, DNS and SSL certificates, AWS and Windows Server.',
    items: [
      { nombre: 'MENTA · Landing', detalle: 'App download page', destino: 'descargas.ourmenta.com', url: 'https://descargas.ourmenta.com' },
      { nombre: 'MENTA · Web app', detalle: 'App for students', destino: 'app.ourmenta.com', url: 'https://app.ourmenta.com' },
      { nombre: 'MENTA · Dashboard', detalle: 'Analytics for student wellbeing services', destino: 'dashboard.ourmenta.com', url: 'https://dashboard.ourmenta.com' },
      { nombre: "Minis Don't Discard", detalle: 'Web game · NASA Space Apps 2026', destino: 'minis-dont-discard.ourmenta.com', url: 'https://minis-dont-discard.ourmenta.com' },
      { nombre: 'AquiLab', detalle: 'Website', destino: 'byaquilab.com', url: 'https://byaquilab.com' },
      { nombre: 'Financial services', detalle: 'Banking core and integrations', destino: 'AWS' },
      { nombre: 'Client reports', detalle: 'Automated reporting', destino: 'Windows Server' },
    ],
  },

  habilidades: {
    titulo: 'Tools',
    meta: (n: number) => `${n} tools`,
    intro: 'The ones I use on real projects.',
    grupoLabel: (a: string) => `${a} tools`,
    grupos: [
      { area: 'Backend', items: ['Java', 'Spring Boot', 'Maven', 'C#', 'ASP.NET Core', 'Razor Pages', 'Entity Framework', 'Python', 'FastAPI', 'REST', 'SOAP', 'XML', 'Microservices', 'API Gateway', 'Go'] },
      { area: 'Frontend', items: ['React', 'TypeScript', 'Vite', 'Angular', 'Vue', 'JavaScript'] },
      { area: 'Data', items: ['PostgreSQL', 'SQL Server', 'MySQL', 'MongoDB', 'DynamoDB', 'Elasticsearch', 'Oracle', 'SQL', 'PL/SQL', 'ETL/ELT', 'BigQuery'] },
      { area: 'Cloud and DevOps', items: ['AWS (EC2, Lightsail, Lambda, S3, SQS, API Gateway, CloudWatch)', 'Google Cloud', 'Docker', 'Docker Compose', 'GitHub Actions', 'Jenkins', 'DNS and SSL'] },
      { area: 'Systems and testing', items: ['Windows Server', 'Linux', 'PowerShell', 'Bash', 'JUnit', 'Mockito', 'Postman', 'RabbitMQ'] },
      { area: 'Automation and AI', items: ['Automation Anywhere (RPA)', 'AI agents', 'MCP', 'Claude Code', 'GitHub Copilot', 'Jira', 'Agile', 'OpenAPI'] },
    ],
  },

  proyectos: {
    titulo: 'Projects',
    meta: (n: number) => `${n} projects`,
    nota: 'Financial-sector projects are shown without client names or real data.',
    items: [
      { contexto: 'Financial services', titulo: 'Regulatory reporting', texto: 'From a week of manual work to minutes, with XML, Excel and flat files ready for the regulator.', stack: 'Python · SQL · PL/SQL · XML' },
      { contexto: 'Financial services', titulo: 'Lending core', texto: 'Mortgage, leasing and consumer loans in one system, refactored toward an API Gateway so it grows without a rebuild.', stack: 'C# · ASP.NET Core · Entity Framework · SQL Server · PostgreSQL' },
      { contexto: 'Financial services', titulo: 'Credit bureau integrations', texto: 'Automated queries and validations with digital signatures and OTP, no manual steps.', stack: 'Java · Spring Boot · SOAP · XML · JUnit · Mockito' },
      { contexto: 'Financial services', titulo: 'Dashboards and reports', texto: 'A trust company’s indicators on one dashboard, and chart reports that generate themselves.', stack: 'ASP.NET · Angular · Python · SQL' },
      { contexto: 'Financial services', titulo: 'AI agents', texto: 'Agents inside the core and an MCP chatbot that answers with system data.', stack: 'MCP · REST APIs' },
      { contexto: 'Public sector', titulo: 'Local government services', texto: 'Tax and municipal services exposed as APIs other agencies can consume.', stack: 'Java · Spring Boot · Python · OpenAPI' },
      { contexto: 'Universidad del Cauca', titulo: 'Faculty points system', texto: 'Faculty salary-point requests move from paper to a role-based workflow up to the university council.', stack: 'Java · Spring Boot · Angular · PostgreSQL · Docker · GitHub Actions' },
      { contexto: 'Universidad del Cauca', titulo: 'Document management', texto: 'Versioning, search and role-based permissions so each person finds only what they should.', stack: 'Spring Boot · React · MongoDB · MySQL · Elasticsearch · RabbitMQ' },
      { contexto: 'Hackathon → Unicauca', titulo: 'MENTA', texto: 'Anonymous student mental-health monitoring, with more than 50 users in its first month.', stack: 'React · TypeScript · Vite · FastAPI' },
    ],
  },

  experiencia: {
    titulo: 'Experience',
    meta: '2025 — 2026',
    formacion: 'B.S. in Systems Engineering, Universidad del Cauca.',
    items: [
      { fechas: 'Nov 2026 – Dec 2026', cargo: 'Technology Coordinator', lugar: 'Financial risk and fintech firm', logros: ['Led the development team and put together technical proposals.', 'Kept building the solutions I proposed.'] },
      { fechas: 'Apr 2026 – Nov 2026', cargo: 'Software Developer', lugar: 'Financial risk and fintech firm', logros: ['Banking core, credit bureau integrations and regulatory reporting.', 'Deployment and monitoring on AWS and Windows Server.'] },
      { fechas: 'Nov 2025 – Dec 2025', cargo: 'Full Stack & DevOps Engineer', lugar: 'Universidad del Cauca · Faculty points system', logros: ['CI/CD pipeline with GitHub Actions, Docker and Docker Compose.'] },
      { fechas: 'Aug 2025 – Apr 2026', cargo: 'Full Stack Engineer', lugar: 'Universidad del Cauca · Document management', logros: ['Requirements with users; Spring Boot and React microservices.'] },
    ],
  },

  certificaciones: {
    titulo: 'Certifications',
    meta: (n: number) => `${n} certificates · 2025–2026`,
    idioma: 'English C1 · EF SET',
    unidad: (n: number) => (n === 1 ? '1 certificate' : `${n} certificates`),
    grupos: [
      { area: 'Automation', icono: 'auto', items: [{ nombre: 'Essentials Automation Professional', emisor: 'Automation Anywhere', anio: '2026' }] },
      { area: 'Cloud', icono: 'cloud', items: [
        { nombre: 'Data Engineering, Big Data & ML on GCP', emisor: 'Google Cloud', anio: '2026' },
        { nombre: 'AWS Fundamentals', emisor: 'AWS', anio: '2026' },
        { nombre: 'Google Cloud Fundamentals', emisor: 'Google Cloud', anio: '2025' },
      ] },
      { area: 'Data', icono: 'data', items: [
        { nombre: 'Google Data Analytics', emisor: 'Google', anio: '2026' },
        { nombre: 'Exploratory Data Analysis in Python', emisor: 'SENA', anio: '2025' },
      ] },
      { area: 'Development', icono: 'code', items: [{ nombre: 'Full Stack with Spring Boot and Angular', emisor: 'DevSenior Code', anio: '2025' }] },
      { area: 'Networking', icono: 'net', items: [{ nombre: 'Introduction to Networks · SRWE', emisor: 'Cisco Networking Academy', anio: '2025' }] },
      { area: 'Management', icono: 'compass', items: [{ nombre: 'Problem Solving and Decision Making', emisor: 'UC Irvine', anio: '2025' }] },
    ],
  },

  contacto: {
    titulo: "Let's talk",
    intro: 'A system to build, data to integrate or a process to automate? Write to me.',
    copiar: 'Copy email',
    copiado: 'Email copied',
    telefono: 'Phone',
    nombre: 'Name',
    correo: 'Email',
    mensaje: 'Message',
    enviar: 'Send message',
    abriendo: 'Preparing…',
    listo: 'Opened in your email',
    error: 'Fill in your name, a valid email and the message.',
    fallback: (c: string) => `If your email app didn’t open, write to me at ${c}.`,
    asunto: (n: string) => `Portfolio contact: ${n}`,
  },
  footer: { sector: 'Financial services' },
}

export const content: Record<Lang, Content> = { en, es }
