export const filters = ['Vista general', 'Frontend', 'Backend', 'Datos', 'Microsoft / .NET', 'Python', 'Herramientas', 'Testing', 'Arquitectura'] as const
export type Filter = typeof filters[number]
type Category = Exclude<Filter, 'Vista general'>
type Kind = 'Lenguaje' | 'Framework' | 'Biblioteca' | 'Base de datos' | 'Herramienta' | 'Plataforma' | 'Práctica'
type Context = 'Empresarial' | 'Académico' | 'Personal' | 'Formativo'

export type Technology = {
  id: string
  name: string
  filters: Category[]
  kind: Kind
  context: Context[]
  description: string
  applications: string[]
  projects: string[]
  logo?: string
  verification: 'Código y documentación' | 'Configuración verificada' | 'Prueba ejecutada'
}

const web = ['livingmax', 'bytefix', 'la-magia-es-el-amor', 'portafolio-profesional']
const python = ['tienda-online-itm']
const dotnet = ['gestion-profesoral', 'evaluacion-raee']
const backend = ['livingmax', 'backend-ecommerce', 'todos']
const trading = ['elite-trading']

function entry(id: string, name: string, categories: Category[], kind: Kind, projects: string[], description: string, applications: string[], logo?: string): Technology {
  const contexts: Record<string, Context> = {
    livingmax: 'Empresarial', scharlok: 'Empresarial', 'la-magia-es-el-amor': 'Empresarial',
    'elite-trading': 'Personal', 'portafolio-profesional': 'Personal', todos: 'Formativo',
    'pm1': 'Formativo', 'clase-web': 'Formativo', faq: 'Formativo',
  }
  return { id, name, filters: categories, kind, projects, description, applications, logo,
    verification: id === 'playwright' ? 'Prueba ejecutada' : ['uvicorn','psycopg','jest','supertest','eslint','prettier'].includes(id) ? 'Configuración verificada' : 'Código y documentación',
    context: [...new Set(projects.map(project => contexts[project] ?? 'Académico'))] }
}

export const technologies: Technology[] = [
  entry('typescript','TypeScript',['Frontend','Backend'],'Lenguaje',[...web,...backend.filter(id=>!web.includes(id)),'gestion-turnos',...python],'JavaScript con tipos para modelar componentes, datos y contratos entre aplicaciones.',['Modelar propiedades de componentes y estructuras del catálogo.','Definir DTO y contratos de servicios en APIs.'],'typescript'),
  entry('react','React',['Frontend'],'Biblioteca',[...web,'gestion-turnos'],'Biblioteca de interfaces basada en componentes reutilizables.',['Componer páginas, tarjetas, formularios y paneles.','Gestionar estado e interacciones del usuario.'],'react'),
  entry('next','Next.js',['Frontend','Backend'],'Framework',['bytefix','la-magia-es-el-amor'],'Framework de React con rutas, layouts y opciones de renderizado en servidor o exportación estática.',['Organizar rutas y layouts con App Router.','Servir la interfaz y lógica de servidor de ByteFix.','Exportar las páginas de terapias y Academia para alojamiento estático.'],'nextjs'),
  entry('nest','NestJS',['Backend'],'Framework',backend,'Framework de servidor para organizar aplicaciones Node.js en módulos.',['Separar controladores, servicios y persistencia.','Desarrollar APIs para catálogos, usuarios y pedidos.'],'nestjs'),
  entry('postgres','PostgreSQL',['Datos','Backend','Python'],'Base de datos',['livingmax','bytefix','gestion-turnos','backend-ecommerce','todos',...python],'Motor relacional utilizado para catálogos, turnos, órdenes y pedidos.',['Persistir entidades relacionadas mediante ORM.','Administrar esquemas y migraciones en los proyectos que las implementan.'],'postgresql'),
  entry('docker','Docker',['Herramientas','Backend'],'Herramienta',['bytefix','gestion-profesoral','livingmax'],'Contenedores para reproducir servicios y entornos de desarrollo.',['Levantar bases de datos y servicios dependientes.','Coordinar servicios locales con Docker Compose.'],'docker'),
  entry('node','Node.js',['Backend','Herramientas'],'Plataforma',[...web,'gestion-turnos','backend-ecommerce','plataforma-peliculas'],'Runtime JavaScript utilizado por APIs y herramientas de frontend.',['Ejecutar servicios NestJS y Express.','Ejecutar compilaciones y pruebas desde npm.'],'nodejs'),
  entry('prisma','Prisma',['Datos','Backend'],'Biblioteca',['bytefix','livingmax'],'ORM con esquema tipado y cliente generado para acceso a datos.',['Definir modelos relacionales y consultas de órdenes o catálogos.','Gestionar cambios de esquema con migraciones.'],'prisma'),
  entry('csharp','C#',['Microsoft / .NET','Backend'],'Lenguaje',dotnet,'Lenguaje utilizado en servicios y aplicaciones académicas de .NET.',['Implementar lógica de consultas y endpoints.','Tipar modelos, respuestas y servicios.'],'csharp'),
  entry('dotnet','.NET',['Microsoft / .NET','Backend'],'Plataforma',dotnet,'Plataforma de ejecución y herramientas de compilación para aplicaciones C#.',['Compilar aplicaciones y pruebas con la CLI de .NET.','Administrar dependencias mediante proyectos y paquetes NuGet.'],'dotnetcore'),
  entry('aspnet','ASP.NET Core',['Microsoft / .NET','Backend'],'Framework',dotnet,'Framework web del ecosistema .NET para APIs y lógica de servidor.',['Exponer consultas y operaciones mediante servicios HTTP.','Integrar autenticación y acceso a datos en Gestión Profesoral.'],'dotnetcore'),
  entry('blazor','Blazor',['Microsoft / .NET','Frontend'],'Framework',dotnet,'Framework de componentes web del ecosistema .NET.',['Construir vistas de acceso, consulta y reportes.'],'blazor'),
  entry('razor','Razor',['Microsoft / .NET','Frontend'],'Lenguaje',dotnet,'Sintaxis de plantillas que integra marcado y C# en componentes.',['Declarar las vistas y su interacción en archivos .razor.']),
  entry('sqlserver','SQL Server',['Microsoft / .NET','Datos'],'Base de datos',dotnet,'Motor relacional utilizado por Gestión Profesoral y la evaluación RAEE.',['Ejecutar consultas sobre registros académicos y alimentar reportes.','Consultar y preparar el esquema mediante scripts SQL.'],'microsoftsqlserver'),
  entry('dapper','Dapper',['Microsoft / .NET','Datos','Backend'],'Biblioteca',['gestion-profesoral'],'Biblioteca de acceso a datos que mapea resultados de consultas SQL a objetos .NET.',['Ejecutar consultas parametrizadas y mapear resultados de reportes.']),
  entry('sqlclient','Microsoft.Data.SqlClient',['Microsoft / .NET','Datos'],'Biblioteca',dotnet,'Proveedor de conexiones de .NET para SQL Server.',['Conectar el servidor de Gestión Profesoral con la base relacional.']),
  entry('sql','SQL / T-SQL',['Datos','Microsoft / .NET'],'Lenguaje',['gestion-profesoral','bytefix','backend-ecommerce'],'Lenguaje de consulta y definición de esquemas en bases relacionales.',['Crear tablas y relaciones.','Consultar y agregar información; usar T-SQL en SQL Server.']),
  entry('python','Python',['Python','Backend','Testing'],'Lenguaje',[...python,'gestion-profesoral','clase-web'],'Lenguaje del backend de Tienda Online y de scripts académicos de pruebas de humo.',['Implementar rutas y operaciones de catálogo, usuarios y pedidos.','Automatizar validaciones HTTP de Gestión Profesoral.'],'python'),
  entry('fastapi','FastAPI',['Python','Backend'],'Framework',python,'Framework Python de la API de Tienda Online.',['Definir rutas para usuarios, productos, categorías y pedidos.','Inyectar la sesión de datos en las operaciones de la API.'],'fastapi'),
  entry('pydantic','Pydantic',['Python','Backend'],'Biblioteca',python,'Biblioteca que valida estructuras y tipos de entrada de la API.',['Declarar modelos y restricciones de los datos recibidos.']),
  entry('sqlalchemy','SQLAlchemy',['Python','Datos','Backend'],'Biblioteca',python,'ORM usado para mapear entidades de Tienda Online a PostgreSQL.',['Definir relaciones y gestionar sesiones de consulta y escritura.']),
  entry('uvicorn','Uvicorn',['Python','Herramientas'],'Herramienta',python,'Servidor ASGI declarado para ejecutar la API FastAPI.',['Servir la aplicación HTTP durante el desarrollo y en la configuración de ejecución.']),
  entry('psycopg','psycopg2',['Python','Datos'],'Biblioteca',python,'Adaptador PostgreSQL declarado para el backend Python.',['Proveer la conexión PostgreSQL utilizada por SQLAlchemy.']),
  entry('angular','Angular',['Python','Frontend'],'Framework',python,'Framework de la interfaz académica de Tienda Online.',['Organizar vistas y rutas de usuarios, productos y pedidos.','Consumir la API mediante servicios HTTP.'],'angular'),
  entry('angular-material','Angular Material',['Python','Frontend'],'Biblioteca',python,'Biblioteca de interfaz para Angular.',['Componer tablas y controles de las vistas administrativas.'],'angular'),
  entry('rxjs','RxJS',['Python','Frontend','Backend'],'Biblioteca',python,'Biblioteca de observables usada en la capa de servicios de Angular.',['Procesar respuestas asíncronas en servicios y componentes.']),
  entry('mql5','MQL5',['Herramientas','Backend'],'Lenguaje',trading,'Lenguaje para programar Expert Advisors en MetaTrader 5.',['Procesar series de datos del mercado.','Implementar reglas, visualizaciones y registros de diagnóstico.']),
  entry('mt5','MetaTrader 5',['Herramientas','Testing'],'Plataforma',trading,'Entorno de ejecución y validación del Expert Advisor.',['Inspeccionar el comportamiento mediante gráficos y el probador visual.']),
  entry('ea','Expert Advisors',['Arquitectura','Herramientas'],'Práctica',trading,'Automatización de lógica operativa mediante programas integrados con MetaTrader 5.',['Traducir reglas en eventos medibles y contrastar resultados en pruebas visuales.']),
  entry('html','HTML5',['Frontend'],'Lenguaje',['scharlok','plataforma-peliculas','pm1','faq','portafolio-profesional'],'Lenguaje de marcado para estructurar páginas web.',['Construir páginas semánticas y componentes accesibles.'],'html5'),
  entry('css','CSS3',['Frontend'],'Lenguaje',['scharlok','plataforma-peliculas','pm1','faq','portafolio-profesional'],'Estilos web para adaptar la presentación y la interacción a la pantalla.',['Implementar navegación, cuadrículas y diseños adaptables.'],'css3'),
  entry('javascript','JavaScript',['Frontend','Backend'],'Lenguaje',['scharlok','plataforma-peliculas','gestion-turnos','pm1'],'Lenguaje utilizado en interfaces y servicios web.',['Controlar interacciones y consumir recursos HTTP.','Construir servicios con Express.'],'javascript'),
  entry('bootstrap','Bootstrap',['Frontend'],'Biblioteca',['plataforma-peliculas'],'Biblioteca de estilos y componentes usada en el proyecto formativo de películas.',['Estructurar páginas y formularios adaptables.'],'bootstrap'),
  entry('tailwind','Tailwind CSS',['Frontend'],'Framework',['la-magia-es-el-amor','portafolio-profesional'],'Framework de utilidades CSS para componer interfaces.',['Combinar utilidades con estilos propios del proyecto.'],'tailwindcss'),
  entry('router','React Router',['Frontend'],'Biblioteca',['livingmax','gestion-turnos'],'Enrutamiento para interfaces React.',['Organizar vistas públicas y privadas o páginas del catálogo.']),
  entry('redux','Redux Toolkit',['Frontend'],'Biblioteca',['gestion-turnos'],'Herramientas de gestión de estado para React.',['Mantener el usuario activo y los datos de turnos en la interfaz.']),
  entry('motion','Motion',['Frontend'],'Biblioteca',['livingmax'],'Biblioteca de animaciones para React.',['Añadir transiciones a elementos de la experiencia web.']),
  entry('lucide','Lucide',['Frontend'],'Biblioteca',['livingmax','portafolio-profesional'],'Biblioteca de iconos vectoriales.',['Acompañar acciones y categorías con iconos decorativos y etiquetas accesibles.']),
  entry('sanity','Sanity CMS / Studio',['Backend','Herramientas'],'Plataforma',['livingmax'],'Plataforma editorial del sitio turístico, anterior a la migración hacia el backend propio.',['Modelar tipos de contenido y administrar publicaciones.'],'sanity'),
  entry('groq','GROQ',['Datos','Backend'],'Lenguaje',['livingmax'],'Lenguaje de consulta de Sanity para recuperar contenido del CMS.',['Proyectar los campos necesarios para construir páginas del catálogo.']),
  entry('rest','APIs REST',['Backend','Arquitectura'],'Práctica',[...backend,...python,'plataforma-peliculas','gestion-turnos','gestion-profesoral'],'Diseño de recursos y operaciones de software mediante HTTP.',['Exponer consultas o CRUD con rutas, validación y respuestas HTTP.','Consumir servicios desde las interfaces web.']),
  entry('cloudinary','Cloudinary',['Backend','Herramientas'],'Plataforma',['backend-ecommerce'],'Servicio multimedia integrado en el backend de e-commerce.',['Gestionar cargas de archivos desde una operación del backend.']),
  entry('mongo','MongoDB',['Datos','Backend'],'Base de datos',['plataforma-peliculas'],'Base documental utilizada en el catálogo académico de películas.',['Guardar y consultar fichas de películas.'],'mongodb'),
  entry('mongoose','Mongoose',['Datos','Backend'],'Biblioteca',['plataforma-peliculas'],'Biblioteca de modelado de documentos de MongoDB.',['Definir un esquema para las fichas de películas y consultar sus documentos.']),
  entry('typeorm','TypeORM',['Datos','Backend'],'Biblioteca',['gestion-turnos','backend-ecommerce','todos'],'ORM TypeScript para persistencia relacional.',['Mapear entidades y consultar usuarios, turnos o pedidos.']),
  entry('express','Express',['Backend'],'Framework',['gestion-turnos','plataforma-peliculas','livingmax'],'Framework HTTP de Node.js para rutas y middleware.',['Implementar rutas REST y controles de aplicación.'],'express'),
  entry('models','Modelado relacional',['Datos','Arquitectura'],'Práctica',['bytefix','gestion-profesoral','gestion-turnos','backend-ecommerce',...python],'Diseño de entidades y relaciones para persistir información de negocio.',['Definir claves y relaciones entre entidades.','Organizar consultas y cambios de esquema.']),
  entry('git','Git',['Herramientas'],'Herramienta',[...web,'gestion-profesoral','elite-trading'],'Control de versiones distribuido.',['Aislar cambios por ramas y revisar el historial de entregas.'],'git'),
  entry('github','GitHub',['Herramientas'],'Plataforma',[...web,'gestion-profesoral','elite-trading',...python],'Plataforma de hospedaje y colaboración sobre repositorios Git.',['Coordinar revisiones, ramas y entregas colaborativas.'],'github'),
  entry('vite','Vite',['Herramientas','Frontend'],'Herramienta',['livingmax','gestion-turnos','portafolio-profesional'],'Servidor de desarrollo y compilador frontend.',['Ejecutar vistas localmente y generar una distribución estática.'],'vitejs'),
  entry('npm','npm',['Herramientas'],'Herramienta',[...web,'backend-ecommerce','plataforma-peliculas'],'Gestión de dependencias y scripts de proyectos Node.js.',['Instalar dependencias desde el lockfile y ejecutar validaciones o compilaciones.'],'npm'),
  entry('powershell','PowerShell',['Herramientas'],'Herramienta',['bytefix','elite-trading','portafolio-profesional'],'Consola y lenguaje de automatización en Windows.',['Coordinar scripts locales de preparación y verificación.'],'powershell'),
  entry('github-pages','GitHub Pages',['Herramientas'],'Plataforma',['portafolio-profesional'],'Alojamiento estático del portafolio original.',['Configurar la ruta base y comprobar enlaces directos para el rediseño.'],'github'),
  entry('cloudflare-pages','Cloudflare Pages',['Herramientas'],'Plataforma',['scharlok','la-magia-es-el-amor'],'Alojamiento estático de la web corporativa y de la vista previa de La Magia.',['Preparar una exportación estática y comprobar rutas y dominios publicados.'],'cloudflare'),
  entry('webpack','Webpack',['Herramientas','Frontend'],'Herramienta',['plataforma-peliculas'],'Empaquetador de módulos del frontend de películas.',['Preparar los módulos JavaScript y el código del navegador.'],'webpack'),
  entry('jest','Jest',['Testing'],'Herramienta',['backend-ecommerce','todos'],'Ejecutor con configuración y casos de prueba en proyectos NestJS.',['Organizar casos unitarios y suites de integración.'],'jest'),
  entry('supertest','Supertest',['Testing'],'Biblioteca',['backend-ecommerce','todos'],'Biblioteca configurada para probar solicitudes HTTP del servidor.',['Preparar solicitudes y comprobar respuestas en casos de integración.']),
  entry('jasmine','Jasmine',['Testing'],'Herramienta',['plataforma-peliculas','pm1'],'Framework con pruebas en el ejercicio de testing del proyecto de películas.',['Organizar casos de prueba para funciones del ejercicio.'],'jasmine'),
  entry('postman','Postman',['Testing','Herramientas'],'Herramienta',['gestion-profesoral'],'Cliente de APIs con colecciones de validación.',['Organizar y ejecutar solicitudes a los endpoints de Gestión Profesoral.'],'postman'),
  entry('openapi','OpenAPI / Swagger',['Testing','Backend'],'Herramienta',['gestion-profesoral','backend-ecommerce',...python],'OpenAPI describe contratos HTTP. Swagger proporciona herramientas para consultarlos.',['Inspeccionar rutas, esquemas y operaciones de APIs.']),
  entry('test-node','Node.js Test Runner',['Testing'],'Herramienta',['livingmax','bytefix'],'Ejecutor nativo de pruebas JavaScript.',['Validar reglas, servicios y comportamientos mediante scripts de pruebas.']),
  entry('playwright','Playwright',['Testing','Herramientas'],'Herramienta',['portafolio-profesional'],'Automatización del navegador para verificar interacciones y diseño.',['Probar navegación, galerías y descargas.','Revisar resoluciones y controles con teclado.'],'playwright'),
  entry('eslint','ESLint',['Herramientas','Testing'],'Herramienta',['livingmax','la-magia-es-el-amor','gestion-turnos'],'Análisis estático de JavaScript y TypeScript configurado en distintos proyectos.',['Detectar patrones problemáticos y aplicar reglas de calidad.'],'eslint'),
  entry('prettier','Prettier',['Herramientas'],'Herramienta',['livingmax','backend-ecommerce'],'Formateador de código con configuración de proyecto.',['Mantener un estilo consistente entre archivos.']),
  entry('architecture','Arquitectura',['Arquitectura'],'Práctica',['bytefix','gestion-profesoral','backend-ecommerce'],'Modelo C4, UML, arquitectura por capas y organización modular.',['Representar contenedores, componentes, estados y despliegue.','Separar interfaz, lógica y persistencia según el proyecto.']),
  entry('design','Principios de diseño',['Arquitectura'],'Práctica',['bytefix','backend-ecommerce'],'Principios SOLID, patrones GoF y separación de responsabilidades.',['Modelar estados y aislar consultas o persistencia mediante componentes y repositorios.']),
  entry('method','Metodología',['Arquitectura'],'Práctica',['bytefix','gestion-profesoral'],'Especificación de requisitos, SDD y GitHub Spec Kit.',['Documentar requisitos, decisiones, casos de uso y tareas.','Relacionar la especificación con la validación.']),
  entry('security','Seguridad',['Arquitectura','Backend'],'Práctica',['bytefix','gestion-profesoral','backend-ecommerce'],'Autenticación, autorización por roles, sesiones, validación y manejo de credenciales.',['Aplicar RBAC, Argon2id y control de sesiones en ByteFix.','Usar JWT o bcrypt según la API y mantener secretos en configuración del entorno.','Validar origen y entradas según el proyecto.']),
  entry('testing','Testing',['Testing'],'Práctica',['bytefix','gestion-profesoral','livingmax','portafolio-profesional'],'Pruebas funcionales, de integración, de humo y revisión responsive.',['Validar flujos, permisos, persistencia y regresiones según el proyecto.','Verificar navegación y comportamiento en navegador.']),
  entry('quality','Calidad de código',['Testing','Herramientas'],'Práctica',['livingmax','la-magia-es-el-amor','portafolio-profesional'],'Tipado, análisis estático y convenciones de calidad.',['Revisar tipos y compilaciones, y aplicar reglas de estilo cuando el proyecto las configura.']),
  entry('tools','Herramientas',['Herramientas'],'Práctica',['portafolio-profesional','bytefix','livingmax'],'Flujo de trabajo con editor, terminal, control de versiones, compilación y entornos locales.',['Organizar cambios en VS Code y PowerShell.','Construir, probar y revisar versiones con Git, GitHub y las herramientas del proyecto.']),
  entry('ai','IA aplicada',['Herramientas','Arquitectura'],'Práctica',['portafolio-profesional','gestion-profesoral'],'Uso de Codex, Copilot y ChatGPT como asistentes de desarrollo y documentación.',['Preparar especificaciones y revisar código bajo supervisión.','Analizar errores y contrastar cambios con pruebas y evidencia.']),
]

export const primary = [
  ['typescript','Lenguaje principal'], ['react','Interfaces modernas'], ['next','Aplicaciones web'],
  ['nest','Backend escalable'], ['postgres','Base de datos principal'], ['docker','Entornos y despliegue'],
] as const

export const ecosystems = [
  { name: 'Ecosistema Microsoft / .NET', icon: 'microsoft', summary: 'Sistemas y aplicaciones universitarias, como Gestión Profesoral y la evaluación RAEE.', ids: ['csharp','dotnet','aspnet','blazor','sqlserver','razor','dapper','sqlclient'] },
  { name: 'Ecosistema Python', icon: 'python', summary: 'API y frontend colaborativos de Tienda Online en el ITM.', ids: ['python','fastapi','pydantic','angular','sqlalchemy','uvicorn','psycopg','angular-material','rxjs'] },
  { name: 'Trading algorítmico', icon: 'trading', summary: 'Automatización de estrategias en Elite Trading.', ids: ['mql5','mt5','ea'] },
  { name: 'Desarrollo web tradicional', icon: 'code', summary: 'Sitios web y proyectos formativos, como SCHARLOK y el catálogo de películas.', ids: ['html','css','javascript','bootstrap'] },
  { name: 'CMS e integraciones', icon: 'cms', summary: 'Contenido turístico en LivingMax e integraciones en APIs.', ids: ['sanity','groq','rest','cloudinary'] },
  { name: 'Persistencia y ORM', icon: 'database', summary: 'Acceso y modelado de datos en ByteFix, Turnos y otros proyectos.', ids: ['mongo','prisma','typeorm','mongoose','dapper','sql','models'] },
]

export const engineering = [
  ['architecture','C4, UML y arquitectura por capas'], ['design','SOLID y patrones GoF'], ['method','SDD, Spec Kit y requisitos'],
  ['security','RBAC, Argon2id y autenticación'], ['testing','Jest, Jasmine, Supertest y Postman'],
  ['quality','ESLint, Prettier y TypeScript'], ['tools','Git, GitHub, Vite y PowerShell'], ['ai','Codex, Copilot y ChatGPT'],
] as const

export const academicReferences: Record<string, { name: string; title: string }> = {
  'tienda-online-itm': { name: 'Tienda Online · ITM', title: 'Proyecto colaborativo de Desarrollo de Software' },
  'evaluacion-raee': { name: 'Evaluación RAEE', title: 'Ejercicio académico de aplicación y servicios web' },
  pm1: { name: 'Proyecto Henry · Módulo 1', title: 'Trabajo de fundamentos web' },
  faq: { name: 'Preguntas Frecuentes', title: 'Práctica de interfaz web' },
  todos: { name: 'Todos', title: 'API formativa con migraciones y repositorios' },
  'clase-web': { name: 'Clase de programación web', title: 'Ejercicios de formación' },
}
