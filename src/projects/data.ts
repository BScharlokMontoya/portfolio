export const areas = ['Full Stack', 'Frontend', 'Backend', 'Automatización'] as const

export type Technology = {
  name: string
  group: 'Frontend' | 'Backend' | 'Base de datos' | 'Herramientas' | 'Arquitectura' | 'Despliegue'
  icon?: 'code' | 'data' | 'layers' | 'screen' | 'speed'
  featured?: boolean
}

export type ProjectMedia = { src: string; alt: string }

export type Project = {
  id: string
  slug: string
  name: string
  title: string
  category: 'empresarial' | 'universitario' | 'comercial' | 'personal' | 'académico'
  areas: (typeof areas)[number][]
  summary: string
  description?: string
  status?: 'production' | 'completed' | 'development'
  period?: string
  technologies: Technology[]
  mainImage?: ProjectMedia
  gallery?: ProjectMedia[]
  problem?: string
  solution?: string
  participation?: string
  features?: string[]
  architecture?: string[]
  learnings?: string[]
  results?: string[]
  links?: { kind: 'site' | 'demo' | 'source'; url: string }[]
  featured: boolean
  order: number
}

function technology(name: string, group: Technology['group'], featured = false, icon?: Technology['icon']): Technology {
  return { name, group, featured, icon }
}

function capture(project: string, file: string, alt: string): ProjectMedia {
  return { src: project + '/' + file + '.webp', alt }
}

export const projects: Project[] = [
  {
    id: '01', order: 1, slug: 'livingmax', name: 'LivingMax', featured: true,
    category: 'empresarial', areas: ['Full Stack', 'Frontend', 'Backend'],
    title: 'Plataforma de gestión turística', status: 'production',
    summary: 'Catálogo de destinos, hoteles, paquetes y promociones, con panel administrativo, usuarios, permisos y publicación de contenido.',
    description: 'LivingMax cuenta con un sitio público para explorar destinos, viajes grupales y promociones. El panel administrativo y la migración hacia un backend propio pertenecen a una rama de desarrollo.',
    mainImage: capture('livingmax', 'inicio', 'Portada pública de LivingMax'),
    gallery: [
      capture('livingmax', 'destinos', 'Catálogo público de destinos'),
      capture('livingmax', 'promociones', 'Sección pública de promociones'),
      capture('livingmax', 'paises-qa', 'Gestión de países en una prueba aislada con datos sintéticos'),
      capture('livingmax', 'destinos-qa', 'Gestión de destinos en el panel de pruebas aislado'),
    ],
    links: [{kind: 'site', url: 'https://livingmaxinternacional.com/'}],
    problem: 'La agencia necesita mostrar su oferta turística y mantener la información editorial de destinos, hoteles y ofertas.',
    solution: 'El sitio organiza la oferta para los viajeros. En desarrollo, un panel propio centraliza el trabajo editorial mediante catálogos y permisos.',
    participation: 'Trabajé en la implementación del backend propio, los paneles editoriales y el explorador de destinos.',
    features: ['Sitio público con destinos, viajes grupales y sección de promociones.', 'Rama de desarrollo con gestión de países, destinos, hoteles, tours y ofertas.', 'Gestión de usuarios y permisos en el panel en desarrollo.'],
    technologies: [
      technology('React', 'Frontend', true, 'screen'), technology('TypeScript', 'Frontend', true), technology('Vite', 'Herramientas', true, 'speed'),
      technology('PostgreSQL', 'Base de datos', true, 'data'), technology('NestJS', 'Backend'), technology('Prisma', 'Backend'),
    ],
    architecture: ['El sitio y el panel tienen aplicaciones frontend independientes.', 'La migración incorpora una API NestJS con Prisma y PostgreSQL.'],
    learnings: ['Modelado de catálogos relacionados, permisos y transición hacia una fuente editorial propia.'],
    results: ['Sitio público accesible. El panel y el backend propios se revisaron en la rama de desarrollo.'],
  },
  {
    id: '02', order: 2, slug: 'bytefix', name: 'ByteFix', featured: true,
    category: 'universitario', areas: ['Full Stack', 'Frontend', 'Backend'],
    title: 'Sistema de gestión de servicios técnicos', status: 'completed', period: '2026',
    summary: 'Gestión del ciclo completo de reparación de equipos, con roles, permisos, trazabilidad, garantías y control de estados.',
    description: 'Sistema interno desarrollado como proyecto académico. Reúne en una orden la recepción del equipo, el trabajo técnico, los cambios de responsable y el cierre.',
    mainImage: capture('bytefix', 'supervision', 'Panel de supervisión de ByteFix con órdenes de prueba'),
    gallery: [
      capture('bytefix', 'acceso', 'Pantalla de acceso de ByteFix'),
      capture('bytefix', 'orden', 'Detalle de una orden con cliente y equipo ficticios'),
      capture('bytefix', 'ciclo', 'Diagnóstico y acciones técnicas de una orden de prueba'),
      capture('bytefix', 'garantia', 'Registro de reparación, entrega y garantía de una orden de prueba'),
      capture('bytefix', 'arquitectura', 'Diagrama de contenedores C4 de la entrega académica de ByteFix'),
    ],
    problem: 'Un taller necesita saber quién responde por cada equipo, en qué estado está la reparación y qué se acordó con el cliente.',
    solution: 'El sistema concentra las acciones técnicas y administrativas en la orden, con permisos por rol y seguimiento por etapa.',
    participation: 'Implementé autenticación y permisos, supervisión y reasignación, historial y pruebas de requisitos no funcionales. El sistema corresponde a una entrega académica.',
    features: ['Recepción y consulta de órdenes.', 'Diagnóstico, repuestos, cotización, reparación, pruebas y entrega.', 'Supervisión de retrasos, reasignación, historial y garantías.'],
    technologies: [
      technology('Next.js', 'Frontend', true, 'screen'), technology('React', 'Frontend'), technology('TypeScript', 'Frontend', true),
      technology('PostgreSQL', 'Base de datos', true, 'data'), technology('Prisma', 'Backend', true, 'layers'),
      technology('Arquitectura C4', 'Arquitectura', false, 'layers'), technology('Patrones GoF y SOLID', 'Arquitectura'),
    ],
    architecture: ['Next.js sirve la interfaz React y ejecuta el servidor en una sola aplicación.', 'Prisma conecta las operaciones del servidor con PostgreSQL.', 'Sesiones y autorización por rol. Los secretos de usuario se almacenan como hashes Argon2id.'],
    learnings: ['Modelado de transiciones por estado y rol, trazabilidad de decisiones y validación de requisitos no funcionales.'],
    results: ['Entrega académica documentada con pruebas y capturas del ciclo de reparación.'],
  },
  {
    id: '03', order: 3, slug: 'scharlok', name: 'SCHARLOK', featured: true,
    category: 'empresarial', areas: ['Frontend'],
    title: 'Plataforma corporativa de servicios tecnológicos', status: 'production', period: '2026',
    summary: 'Sitio web corporativo con catálogo de soluciones tecnológicas, planes comerciales, comparador y canales de contacto.',
    mainImage: capture('scharlok', 'inicio', 'Portada pública de SCHARLOK'),
    gallery: [
      capture('scharlok', 'servicios', 'Catálogo público de servicios'),
      capture('scharlok', 'planes', 'Comparador de planes de desarrollo web'),
      capture('scharlok', 'corporativo', 'Sección corporativa Conoce SCHARLOK'),
      capture('scharlok', 'movil', 'Portada pública en vista móvil'),
    ],
    links: [{kind: 'site', url: 'https://scharlok.com/'}],
    problem: 'La empresa necesita presentar su oferta tecnológica y explicar las diferencias entre servicios y planes.',
    solution: 'Un sitio corporativo conecta las soluciones, el detalle de cada servicio, los planes y los canales de contacto.',
    participation: 'Desarrollé la portada, el catálogo de servicios y la navegación, y preparé la publicación de los planes web aprobados.',
    features: ['Catálogo y fichas de servicios.', 'Comparador de planes comerciales.', 'Páginas corporativas, navegación adaptable y contacto.'],
    technologies: [
      technology('HTML', 'Frontend', true), technology('CSS', 'Frontend', true, 'screen'), technology('JavaScript', 'Frontend', true),
      technology('SEO', 'Herramientas', true), technology('Cloudflare Pages', 'Despliegue'),
    ],
    architecture: ['Sitio estático con páginas HTML y datos de servicios compartidos mediante JavaScript.'],
    learnings: ['Navegación entre páginas estáticas, comparación de información comercial y adaptación a móviles.'],
    results: ['Portada, catálogo y páginas corporativas accesibles en el dominio oficial.'],
  },
  {
    id: '04', order: 4, slug: 'la-magia-es-el-amor', name: 'La Magia es el Amor', featured: true,
    category: 'comercial', areas: ['Frontend'],
    title: 'Sitio web de marca y presencia digital', status: 'development', period: '2026',
    summary: 'Desarrollo de un sitio web para un emprendimiento, con una experiencia visual atractiva, identidad de marca y diseño adaptable a diferentes dispositivos.',
    description: 'La vista previa pública presenta la marca de Lady Montoya, sus terapias y la Academia. La entrega comprobada es un sitio informativo con páginas de detalle.',
    mainImage: capture('la-magia-es-el-amor', 'inicio', 'Portada de la vista previa pública de La Magia es el Amor'),
    gallery: [
      capture('la-magia-es-el-amor', 'academia', 'Página de la Academia en una ejecución local de la rama de vista previa'),
      capture('la-magia-es-el-amor', 'terapias', 'Catálogo de terapias en una ejecución local de la rama de vista previa'),
      capture('la-magia-es-el-amor', 'movil', 'Portada móvil en una ejecución local de la rama de vista previa'),
    ],
    links: [{kind: 'site', url: 'https://la-magia-es-el-amor.pages.dev/'}],
    problem: 'El emprendimiento necesita una presencia web que comunique su identidad y explique su oferta.',
    solution: 'Un sitio de marca reúne la portada, las secciones de terapias y Academia y páginas de detalle reutilizables.',
    participation: 'Implementé páginas de detalle reutilizables de cursos y terapias y configuré la exportación estática de la vista previa.',
    features: ['Portada adaptable.', 'Catálogo y páginas de detalle de terapias.', 'Academia con fichas de cursos y programas.'],
    technologies: [
      technology('Next.js', 'Frontend', true, 'screen'), technology('React', 'Frontend', true),
      technology('TypeScript', 'Frontend', true), technology('Tailwind CSS', 'Frontend', true), technology('Cloudflare Pages', 'Despliegue'),
    ],
    architecture: ['Next.js con App Router, contenido local y exportación estática para Cloudflare Pages.'],
    learnings: ['Reutilización de páginas de detalle para contenidos con una identidad visual compartida.'],
    results: ['Vista previa pública accesible.'],
  },
  {
    id: '05', order: 5, slug: 'elite-trading', name: 'Elite Trading', featured: true,
    category: 'personal', areas: ['Automatización'],
    title: 'Expert Advisor — Trading algorítmico', status: 'development',
    summary: 'Desarrollo de un robot de trading para MetaTrader 5, orientado a automatizar estrategias operativas mediante reglas programables.',
    mainImage: capture('elite-trading', 'grafico', 'Recorte de un gráfico real del probador visual de MetaTrader 5'),
    problem: 'Convertir criterios de análisis del mercado en reglas ejecutables y medibles.',
    solution: 'Un Expert Advisor analiza información del mercado dentro de MetaTrader 5. Su desarrollo incluye pruebas del reconocimiento de contextos y componentes visuales.',
    participation: 'Desarrollo y reviso el Expert Advisor y su evolución por versiones.',
    features: ['Procesamiento de series de precios.', 'Visualización en gráficos y auditoría de eventos para pruebas.'],
    technologies: [
      technology('MQL5', 'Herramientas', true), technology('MetaTrader 5', 'Herramientas', true, 'screen'),
      technology('Algoritmos', 'Arquitectura', true, 'layers'), technology('Automatización', 'Arquitectura', true, 'speed'),
    ],
    architecture: ['Expert Advisor en MQL5 con módulos auxiliares y un flujo de validación mediante el probador visual.'],
    learnings: ['Formalización de reglas, registro de observaciones y contraste de la salida del detector con el gráfico.'],
    results: ['Existe evidencia visual en el probador de MetaTrader 5.'],
  },
  {
    id: '06', order: 6, slug: 'gestion-turnos', name: 'Gestión de Turnos', featured: true,
    category: 'académico', areas: ['Full Stack', 'Frontend', 'Backend'],
    title: 'Sistema de turnos bancarios', status: 'completed', period: '2024',
    summary: 'Aplicación web para el registro, autenticación, control de acceso y programación de turnos por horario.',
    mainImage: capture('gestion-turnos', 'acceso', 'Pantalla local de inicio de sesión de Gestión de Turnos'),
    gallery: [capture('gestion-turnos', 'registro', 'Formulario local de registro de Gestión de Turnos')],
    problem: 'Organizar la solicitud de turnos y permitir que cada usuario gestione sus citas.',
    solution: 'Una interfaz de registro y acceso se conecta a una API de usuarios y turnos.',
    participation: 'Desarrollé la aplicación como proyecto académico del Módulo 3.',
    features: ['Registro e inicio de sesión.', 'Consulta y cancelación de turnos desde la cuenta. La API expone una operación para programarlos.'],
    technologies: [
      technology('React', 'Frontend', true, 'screen'), technology('JavaScript', 'Frontend'), technology('Redux Toolkit', 'Frontend'),
      technology('TypeScript', 'Backend', true), technology('Express', 'Backend', true),
      technology('PostgreSQL', 'Base de datos', true, 'data'), technology('TypeORM', 'Backend', false, 'layers'), technology('Vite', 'Herramientas'),
    ],
    architecture: ['Frontend React con vistas públicas y de usuario. API Express separada con persistencia mediante TypeORM.'],
    learnings: ['Integración entre una SPA, una API y una base de datos relacional.'],
    results: ['El repositorio histórico contiene las vistas, la API y el modelo de turnos.'],
  },
  {
    id: '07', order: 7, slug: 'backend-ecommerce', name: 'Backend para E-commerce', featured: false,
    mainImage: { src: 'backend-ecommerce/codigo.svg', alt: 'Ilustración de código en TypeScript · NestJS' },
    category: 'académico', areas: ['Backend'],
    title: 'API de comercio electrónico', period: '2025',
    summary: 'API modular para usuarios, productos, categorías, pedidos y archivos.',
    problem: 'Centralizar en una API las operaciones de un comercio electrónico.',
    solution: 'Módulos de NestJS exponen recursos con persistencia relacional y controles de autenticación.',
    features: ['Gestión de productos y categorías.', 'Usuarios, autenticación y permisos.', 'Pedidos y carga de archivos.'],
    technologies: [technology('TypeScript', 'Backend', true), technology('NestJS', 'Backend', true), technology('TypeORM', 'Backend', true), technology('PostgreSQL', 'Base de datos', true, 'data')],
    architecture: ['Controladores, servicios y repositorios separados por dominio.'],
    results: ['El repositorio contiene la API y un esqueleto de pruebas de integración.'],
  },
  {
    id: '08', order: 8, slug: 'plataforma-peliculas', name: 'Plataforma de información de películas', featured: false,
    mainImage: { src: 'plataforma-peliculas/codigo.svg', alt: 'Ilustración de código en JavaScript · Express' },
    category: 'académico', areas: ['Full Stack', 'Frontend', 'Backend'],
    title: 'Catálogo web de películas', period: '2024',
    summary: 'Catálogo con consulta de películas y un formulario para añadir fichas mediante una API.',
    problem: 'Mostrar información de películas y permitir agregar nuevas fichas al catálogo.',
    solution: 'Una interfaz JavaScript consume una API Express que almacena fichas en MongoDB.',
    features: ['Listado de películas con fichas.', 'Formulario de alta de películas.', 'Páginas informativas.'],
    technologies: [technology('JavaScript', 'Frontend', true), technology('Webpack', 'Herramientas', true, 'speed'), technology('Express', 'Backend', true), technology('MongoDB', 'Base de datos', true, 'data')],
    links: [{kind: 'source', url: 'https://github.com/pi-rym/PM2-BScharlokMontoya'}],
    results: ['El repositorio conserva frontend y backend con rutas para las fichas.'],
  },
  {
    id: '09', order: 9, slug: 'gestion-profesoral', name: 'Gestión Profesoral', featured: false,
    category: 'universitario', areas: ['Full Stack', 'Frontend', 'Backend'],
    title: 'Sistema de gestión y consulta profesoral', period: '2026',
    summary: 'Sistema universitario colaborativo para organizar información profesoral, consultar registros y generar reportes.',
    problem: 'Dar acceso organizado a información académica y administrativa para su consulta.',
    solution: 'Frontend Blazor y API ASP.NET Core, con permisos y consultas de reportes.',
    participation: 'Participé en el desarrollo backend de consultas y en la preparación de la versión V4. El sistema fue un trabajo colaborativo.',
    technologies: [technology('Blazor', 'Frontend', true, 'screen'), technology('C#', 'Backend', true), technology('ASP.NET Core', 'Backend', true), technology('SQL Server', 'Base de datos', true, 'data')],
    mainImage: capture('gestion-profesoral', 'acceso', 'Pantalla pública de acceso a Gestión Profesoral'),
    links: [{kind: 'site', url: 'https://gestion-profesoral.runasp.net/'}],
    architecture: ['Cliente y API en proyectos .NET separados.'],
  },
  {
    id: '10', order: 10, slug: 'portafolio-profesional', name: 'Portafolio profesional', featured: false,
    mainImage: { src: 'portafolio-profesional/codigo.svg', alt: 'Ilustración de código en React · TypeScript' },
    category: 'personal', areas: ['Frontend'],
    title: 'Portafolio web de software', status: 'production', period: '2026',
    summary: 'Presentación profesional con fichas de proyectos, catálogo filtrable y descarga de la hoja de vida.',
    problem: 'Reunir la trayectoria y las evidencias de los proyectos en un sitio fácil de consultar.',
    solution: 'Una aplicación estática reúne el perfil, los proyectos y sus recursos, con una ruta directa para cada ficha.',
    features: ['Navegación adaptable y descarga del CV.', 'Catálogo con búsqueda y filtros combinables.', 'Fichas con galerías ampliables.'],
    technologies: [technology('React', 'Frontend', true, 'screen'), technology('TypeScript', 'Frontend', true), technology('Tailwind CSS', 'Frontend', true), technology('Vite', 'Herramientas', true, 'speed')],
    architecture: ['Contenido tipado en TypeScript y navegación mediante hash compatible con alojamiento estático.'],
    links: [
      {kind: 'site', url: 'https://bscharlokmontoya.github.io/portfolio/'},
      {kind: 'source', url: 'https://github.com/BScharlokMontoya/portfolio'},
    ],
    results: ['Versión integrada publicada en GitHub Pages.'],
  },
]
