import { BarChart3, BriefcaseBusiness, CodeXml, GraduationCap, Handshake, Layers3, Lightbulb, MessageSquare, Monitor, RefreshCw, Rocket, Settings, ShieldCheck, Target, Users } from 'lucide-react'

type Competency = { name: string; icon: typeof Monitor }
type Experience = {
  id: string
  company: string
  role: string
  start: string
  end?: string
  location: string
  summary: string
  competencies: Competency[]
  responsibilities: string[]
  logo?: string
  website?: string
  project?: string
}

export const experiences: Experience[] = [
  {
    id: 'livingmax', logo: 'livingmax.webp', company: 'LivingMax', role: 'Director comercial', start: '2026-05',
    location: 'Envigado, Colombia',
    summary: 'Dirección comercial, gestión de equipos, optimización de procesos de venta e identificación de oportunidades de digitalización.',
    competencies: [
      { name: 'Liderazgo', icon: Users }, { name: 'Gestión de equipos', icon: BarChart3 },
      { name: 'Análisis de procesos', icon: Settings }, { name: 'Transformación digital', icon: Monitor },
    ],
    responsibilities: [
      'Dirección y coordinación de las actividades comerciales.',
      'Gestión y acompañamiento de equipos comerciales.',
      'Identificación de oportunidades de mejora en los procesos de venta.',
      'Definición de estrategias comerciales.',
      'Identificación de necesidades empresariales susceptibles de digitalización.',
      'Participación en el desarrollo de soluciones tecnológicas para la organización.',
    ],
    website: 'https://livingmaxinternacional.com/',
    project: 'livingmax',
  },
  {
    id: 'emtelco', logo: 'emtelco.webp', website: 'https://emtelco.com.co/', company: 'Emtelco', role: 'Formador', start: '2024-07', end: '2026-04',
    location: 'Medellín, Colombia',
    summary: 'Capacitación de equipos comerciales, análisis de indicadores de ventas y productividad, elaboración de informes y ejecución de planes de mejora.',
    competencies: [
      { name: 'Capacitación', icon: GraduationCap }, { name: 'Análisis de indicadores', icon: BarChart3 },
      { name: 'Comunicación', icon: MessageSquare }, { name: 'Mejora continua', icon: RefreshCw },
    ],
    responsibilities: [
      'Formación y capacitación de equipos comerciales.',
      'Acompañamiento en procesos de aprendizaje.',
      'Análisis de indicadores de ventas y productividad.',
      'Elaboración de informes de gestión.',
      'Identificación de oportunidades de mejora.',
      'Diseño y ejecución de planes de fortalecimiento del desempeño.',
    ],
  },
  {
    id: 'megalinea', logo: 'megalinea.webp', website: 'https://www.megalinea.com.co/WebSite', company: 'Megalínea S.A.S.', role: 'Asesor comercial', start: '2020-01', end: '2022-03',
    location: 'Medellín, Colombia',
    summary: 'Asesoría en créditos y cartera, atención al cliente y apoyo a la productividad comercial para Banco de Bogotá.',
    competencies: [
      { name: 'Servicios financieros', icon: Layers3 }, { name: 'Negociación', icon: Handshake },
      { name: 'Orientación a resultados', icon: Target }, { name: 'Atención al cliente', icon: Users },
    ],
    responsibilities: [
      'Asesoría comercial relacionada con productos crediticios.',
      'Atención y acompañamiento a clientes.',
      'Gestión comercial en servicios financieros.',
      'Análisis de las necesidades de los clientes.',
      'Apoyo al cumplimiento de objetivos comerciales.',
    ],
  },
]

export const journey = [
  { period: '2024 — 2025', icon: GraduationCap, description: 'Formación Full Stack y primeros proyectos de software, aplicando conocimientos de desarrollo web, programación y bases de datos.' },
  { period: '2026', icon: CodeXml, description: 'Desarrollo de sistemas de información, aplicaciones empresariales y proyectos universitarios con enfoque en arquitectura y calidad de software.' },
  { period: 'Actualidad', icon: Rocket, description: 'Desarrollo web, arquitectura de software, automatización de procesos y fortalecimiento de mis capacidades como desarrollador Full Stack.' },
]

export const skills = [
  { name: 'Análisis de requerimientos', icon: Monitor, description: 'Identificación de necesidades y transformación de requisitos empresariales en funcionalidades de software.' },
  { name: 'Gestión de equipos', icon: Users, description: 'Coordinación, acompañamiento, formación y comunicación con equipos de trabajo.' },
  { name: 'Diseño de soluciones', icon: Settings, description: 'Planteamiento de soluciones tecnológicas adaptadas a necesidades concretas.' },
  { name: 'Análisis de procesos', icon: BarChart3, description: 'Comprensión de flujos de trabajo e identificación de oportunidades de mejora.' },
  { name: 'Desarrollo de software', icon: CodeXml, description: 'Construcción de aplicaciones web, servicios y sistemas de información.' },
  { name: 'Resolución de problemas', icon: ShieldCheck, description: 'Análisis de situaciones, identificación de causas y búsqueda de soluciones.' },
  { name: 'Mejora continua', icon: Rocket, description: 'Evaluación de resultados, aprendizaje y optimización de procesos.' },
  { name: 'Pensamiento estratégico', icon: Lightbulb, description: 'Comprensión de objetivos empresariales y alineación de soluciones con las necesidades del negocio.' },
]

export const process = [
  { title: 'Entender la necesidad', icon: Users },
  { title: 'Diseñar la solución', icon: Layers3 },
  { title: 'Desarrollar e implementar', icon: CodeXml },
  { title: 'Generar valor y mejora', icon: BarChart3 },
]

export function metrics(projects: number) {
  return [
    { value: experiences.length, description: 'Experiencias laborales destacadas', icon: BriefcaseBusiness },
    { value: projects, description: 'Proyectos de desarrollo', icon: CodeXml },
    { value: 'Full Stack', description: 'Enfoque profesional y formación', icon: GraduationCap },
  ]
}
