// Todo el texto del sitio vive aquí. Reglas: sin frases melosas, sin nombrar a la
// empresa actual ni a sus clientes, sin CV ni tesis.

export const persona = {
  nombre: 'Jesús Gabriel Parra Dugarte',
  lineas: ['Jesús Gabriel', 'Parra Dugarte'],
  rolCorto: 'Ingeniero de software full stack',
  rol: 'Ingeniero de software full stack especializado en el sector financiero',
  resumen:
    'Llevo proyectos de principio a fin: levanto requisitos con el cliente, diseño la solución, la programo, la despliego y la monitoreo en producción.',
  ciudad: 'Popayán, Colombia',
  correo: 'jesusparrad712@gmail.com',
  telefono: { visible: '+57 317 561 8190', href: 'tel:+573175618190' },
  linkedin: 'https://www.linkedin.com/in/gabriel-parra-dugarte/',
  github: 'https://github.com/ParraJesus',
}

export const etapas = ['Requisitos', 'Diseño', 'Desarrollo', 'Pruebas', 'Despliegue', 'Monitoreo']

export const sobreMi =
  'Ingeniero de sistemas de la Universidad del Cauca, trabajando en el sector financiero desde 2025. Me reúno con usuarios y clientes para entender qué necesitan, convierto eso en propuestas técnicas y diseño servicios e integraciones seguras y confiables. Construyo, pruebo y despliego esas soluciones, automatizo los despliegues y vigilo que funcionen en producción. Hoy coordino un equipo de desarrollo sin dejar de programar.'

export const produccion = {
  intro:
    'Todo desplegado con Docker detrás de nginx en un VPS propio, más servicios en AWS y Windows Server.',
  items: [
    { nombre: 'MENTA · Landing', detalle: 'Página de descarga de la app', destino: 'descargas.ourmenta.com', url: 'https://descargas.ourmenta.com' },
    { nombre: 'MENTA · App web', detalle: 'Aplicación para estudiantes', destino: 'app.ourmenta.com', url: 'https://app.ourmenta.com' },
    { nombre: 'MENTA · Dashboard', detalle: 'Analítica para Bienestar Universitario', destino: 'dashboard.ourmenta.com', url: 'https://dashboard.ourmenta.com' },
    { nombre: "Minis Don't Discard", detalle: 'Juego web · NASA Space Apps 2026', destino: 'minis-dont-discard.ourmenta.com', url: 'https://minis-dont-discard.ourmenta.com' },
    { nombre: 'AquiLab', detalle: 'Sitio web estático', destino: 'byaquilab.com', url: 'https://byaquilab.com' },
    { nombre: 'Servicios financieros', detalle: 'Core bancario e integraciones', destino: 'AWS · EC2, Lightsail, Lambda' },
    { nombre: 'Reportes y servicios de clientes', detalle: 'Reportes automáticos', destino: 'Windows Server' },
  ] as { nombre: string; detalle: string; destino: string; url?: string }[],
}

export const habilidades: { area: string; items: string[] }[] = [
  { area: 'Backend', items: ['Java', 'Spring Boot', 'Maven', 'C#', 'ASP.NET Core', 'Razor Pages', 'Entity Framework', 'Python', 'FastAPI', 'REST', 'SOAP', 'XML', 'Microservicios', 'API Gateway', 'Go'] },
  { area: 'Frontend', items: ['React', 'TypeScript', 'Vite', 'Angular', 'Vue', 'JavaScript'] },
  { area: 'Datos', items: ['PostgreSQL', 'SQL Server', 'MySQL', 'MongoDB', 'DynamoDB', 'Elasticsearch', 'Oracle', 'SQL', 'PL/SQL', 'ETL/ELT', 'BigQuery'] },
  { area: 'Nube y DevOps', items: ['AWS (EC2, Lightsail, Lambda, S3, SQS, API Gateway, CloudWatch, Budgets)', 'Google Cloud', 'Docker', 'Docker Compose', 'GitHub Actions', 'Jenkins'] },
  { area: 'Sistemas y pruebas', items: ['Windows Server', 'Linux', 'PowerShell', 'Bash', 'JUnit', 'Mockito', 'Postman', 'RabbitMQ'] },
  { area: 'IA y gestión', items: ['Agentes de IA', 'MCP', 'Claude Code', 'GitHub Copilot', 'Jira', 'Ágil', 'Requisitos', 'Documentación OpenAPI'] },
]

export const proyectos = {
  nota: 'Los proyectos del sector financiero se muestran sin nombres de clientes ni datos reales.',
  items: [
    { contexto: 'Sector financiero', titulo: 'Automatización de reportes regulatorios', texto: 'De una semana de trabajo manual a minutos. Genera XML, Excel y archivos planos para el ente regulador.', stack: 'Python · SQL · PL/SQL · XML · FTP' },
    { contexto: 'Sector financiero', titulo: 'Core bancario de crédito', texto: 'Módulos de crédito hipotecario, leasing y consumo; amortización francesa y bullet; refactor hacia API Gateway; agentes de IA.', stack: 'C# · ASP.NET Core · Entity Framework · SQL Server · PostgreSQL' },
    { contexto: 'Sector financiero', titulo: 'Integraciones con centrales de riesgo', texto: 'Web services SOAP para consultas y validaciones, con firmas digitales, OTP y transferencias FTP.', stack: 'Java · Spring Boot · SOAP · XML · JUnit · Mockito' },
    { contexto: 'Sector financiero', titulo: 'Dashboards y reportes analíticos', texto: 'Tablero de indicadores para una fiduciaria y servicio de reportes automáticos con gráficas.', stack: 'ASP.NET · Angular · Python · SQL · Windows Server' },
    { contexto: 'Sector financiero', titulo: 'Agentes de IA y chatbot', texto: 'Agentes integrados en el core y chatbot completo sobre MCP.', stack: 'MCP · APIs REST' },
    { contexto: 'Sector público', titulo: 'Servicios para entidades territoriales', texto: 'Benchmarking tributario y servicios municipales expuestos como APIs; requisitos levantados en sitio.', stack: 'Java · Spring Boot · Python · OpenAPI' },
    { contexto: 'Universidad del Cauca', titulo: 'Sistema de Puntos de PI', texto: 'Solicitudes de puntos salariales de profesores con flujo por roles hasta el consejo universitario.', stack: 'Java · Spring Boot · Angular · PostgreSQL · Docker · GitHub Actions' },
    { contexto: 'Universidad del Cauca', titulo: 'Gestor documental', texto: 'Versiones, búsqueda con Elasticsearch, permisos granulares tipo IAM y tareas con trazabilidad.', stack: 'Spring Boot · React · MongoDB · MySQL · Elasticsearch · RabbitMQ' },
    { contexto: 'Hackathon → Unicauca', titulo: 'MENTA', texto: 'Monitoreo anónimo de salud mental estudiantil. Web, app móvil y API. Más de 50 usuarios el primer mes.', stack: 'React · TypeScript · Vite · FastAPI' },
  ] as { contexto: string; titulo: string; texto: string; stack: string }[],
}

export const experiencia = {
  items: [
    { fechas: 'nov 2026 – hoy', cargo: 'Coordinador de Tecnología', lugar: 'Firma de riesgo financiero y fintech', logros: ['Coordino al equipo de desarrollo y armo propuestas técnicas.', 'Sigo programando las soluciones que propongo.'] },
    { fechas: 'abr 2026 – nov 2026', cargo: 'Software Developer', lugar: 'Firma de riesgo financiero y fintech', logros: ['Core bancario, integraciones con centrales y reportes regulatorios.', 'Despliegue y monitoreo en AWS y Windows Server.'] },
    { fechas: 'nov 2025 – dic 2025', cargo: 'Full Stack & DevOps Engineer', lugar: 'Universidad del Cauca · Sistema de Puntos', logros: ['Pipeline CI/CD con GitHub Actions, Docker y Docker Compose.'] },
    { fechas: 'ago 2025 – abr 2026', cargo: 'Full Stack Engineer', lugar: 'Universidad del Cauca · Gestor documental', logros: ['Requisitos con usuarios; microservicios Spring Boot y React.'] },
  ] as { fechas: string; cargo: string; lugar: string; logros: string[] }[],
  formacion:
    'Ingeniería de Sistemas, Universidad del Cauca · Certificaciones: AWS Fundamentals, Google Cloud Fundamentals, Data Engineering on GCP, Google Data Analytics, Full Stack Spring Boot + Angular, Cisco Networking.',
}

export const enlacesExternos = [
  { nombre: 'LinkedIn', url: 'https://www.linkedin.com/in/gabriel-parra-dugarte/' },
  { nombre: 'GitHub', url: 'https://github.com/ParraJesus' },
  { nombre: 'ArtStation', url: 'https://www.artstation.com/jesusparra' },
  { nombre: 'itch.io', url: 'https://lonelylighthouse.itch.io/' },
  { nombre: 'CGTrader', url: 'https://www.cgtrader.com/gabrielparra' },
  { nombre: 'MENTA', url: 'https://app.ourmenta.com/' },
]

export const secciones = [
  { id: 'sobre', nombre: 'Sobre mí' },
  { id: 'produccion', nombre: 'En producción' },
  { id: 'habilidades', nombre: 'Habilidades' },
  { id: 'proyectos', nombre: 'Proyectos' },
  { id: 'experiencia', nombre: 'Experiencia' },
]
