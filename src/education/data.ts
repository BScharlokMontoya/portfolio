import { CodeXml, Database, Layers3, Monitor, Network, Workflow, type LucideIcon } from 'lucide-react'

type Institution = {
  id: 'itm' | 'soyhenry'
  name: string
  program: string
  type: string
  description: string
  website: string
  logoSize: { width: number; height: number }
  location?: string
  status?: string
  period?: string
  collaboration?: { role: string; type: string; description: string; competencies: string[] }
}

export const university: Institution = {
  id: 'itm',
  logoSize: { width: 530, height: 241 },
  name: 'Instituto Tecnológico Metropolitano',
  program: 'Tecnología en Desarrollo de Software',
  type: 'Formación Universitaria',
  location: 'Medellín, Colombia',
  status: 'En curso',
  description: 'Formación orientada al desarrollo de aplicaciones, arquitectura de software, sistemas de información, bases de datos y redes informáticas.',
  website: 'https://www.itm.edu.co/',
}

export const bootcamp: Institution = {
  id: 'soyhenry',
  logoSize: { width: 530, height: 194 },
  name: 'Academia SoyHenry',
  program: 'Bootcamp de Desarrollo Full Stack',
  type: 'Formación Intensiva',
  period: '2024 — 2025',
  description: 'Formación práctica en programación, desarrollo frontend y backend, bases de datos, APIs y construcción de aplicaciones web.',
  website: 'https://www.soyhenry.com/',
  collaboration: {
    role: 'Staff Académico',
    type: 'Colaboración Académica',
    description: 'Acompañamiento a estudiantes durante el desarrollo de los proyectos prácticos asignados por el instructor, apoyando su proceso de aprendizaje.',
    competencies: ['Acompañamiento técnico', 'Mentoría académica', 'Comunicación', 'Trabajo colaborativo'],
  },
}

type Area = { id: string; name: string; summary: string; icon: LucideIcon; topics: string[] }

export const academicAreas: Area[] = [
  { id: 'programacion', name: 'Programación', summary: 'Fundamentos, POO y algoritmos.', icon: CodeXml,
    topics: ['Fundamentos de programación', 'Programación orientada a objetos', 'Lógica de programación', 'Estructuras de datos', 'Algoritmos'] },
  { id: 'web', name: 'Desarrollo Web', summary: 'Aplicaciones web, servicios y APIs.', icon: Monitor,
    topics: ['Desarrollo frontend', 'Desarrollo backend', 'Aplicaciones Full Stack', 'Servicios web', 'APIs REST', 'Integración de aplicaciones'] },
  { id: 'datos', name: 'Bases de Datos', summary: 'Modelado, consultas y persistencia.', icon: Database,
    topics: ['Modelado relacional', 'Consultas SQL', 'Persistencia', 'Gestión de información', 'Diseño de bases de datos'] },
  { id: 'ingenieria', name: 'Ingeniería de Software', summary: 'Arquitectura, SOLID y patrones de diseño.', icon: Layers3,
    topics: ['Arquitectura de software', 'Principios SOLID', 'Patrones de diseño GoF', 'Modelo C4', 'UML', 'Calidad y mantenibilidad', 'Documentación técnica'] },
  { id: 'redes', name: 'Redes e Infraestructura', summary: 'Redes LAN, conectividad y fundamentos de infraestructura.', icon: Network,
    topics: ['Redes informáticas', 'Redes LAN', 'Conectividad', 'Fundamentos de infraestructura', 'Comunicación entre sistemas'] },
  { id: 'sistemas', name: 'Sistemas de Información', summary: 'Análisis, modelado y diseño de soluciones.', icon: Workflow,
    topics: ['Análisis de requerimientos', 'Modelado de procesos', 'Diseño de sistemas', 'Identificación de necesidades', 'Soluciones tecnológicas empresariales'] },
]

export const academicProjects = [
  { slug: 'bytefix', institution: 'ITM' },
  { slug: 'gestion-profesoral', institution: 'ITM' },
  { slug: 'plataforma-peliculas', institution: 'SoyHenry' },
] as const

export const otherAcademicProjects = [
  { slug: 'gestion-turnos', institution: 'SoyHenry' },
  { slug: 'backend-ecommerce', institution: 'SoyHenry' },
  { slug: 'tienda-online-itm', institution: 'ITM' },
  { slug: 'evaluacion-raee', institution: 'ITM' },
] as const
