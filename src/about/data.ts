import { Atom, BookOpen, ChartNoAxesColumnIncreasing, Cpu, GraduationCap, Heart, Lightbulb, Rocket, Search, UsersRound, type LucideIcon } from 'lucide-react'

type Interest = {
  id: string
  name: string
  description: string
  icon?: LucideIcon
}

export const interests: Interest[] = [
  { id: 'trading', name: 'Trading', description: 'Analizar los mercados, aprender estrategias y mejorar mi disciplina.' },
  { id: 'anime', name: 'Anime', description: 'Historias, valores y perspectivas que me inspiran.' },
  { id: 'familia', name: 'Familia', description: 'Mi base, mi apoyo y una de mis mayores motivaciones.', icon: UsersRound },
  { id: 'tecnologia', name: 'Tecnología e IA', description: 'Explorar, crear y ver cómo la tecnología transforma el mundo.', icon: Cpu },
  { id: 'aprender', name: 'Aprender', description: 'Adquirir nuevos conocimientos y habilidades constantemente.', icon: BookOpen },
  { id: 'emprendimiento', name: 'Emprendimiento', description: 'Crear, construir ideas, generar valor y llevar proyectos a otro nivel.', icon: Rocket },
]

type Trait = { name: string; description: string; icon: LucideIcon }

export const traits: Trait[] = [
  { name: 'Curioso', description: 'Me gusta descubrir cómo funcionan las cosas y entender el porqué.', icon: Search },
  { name: 'Analítico', description: 'Disfruto observar, interpretar información y encontrar diferentes soluciones.', icon: ChartNoAxesColumnIncreasing },
  { name: 'Autodidacta', description: 'Me gusta aprender por iniciativa propia y explorar nuevos conocimientos.', icon: GraduationCap },
  { name: 'Creativo', description: 'Disfruto encontrar nuevas maneras de hacer las cosas.', icon: Lightbulb },
  { name: 'Multidisciplinario', description: 'Me interesa aprender sobre diferentes áreas del conocimiento y conectar ideas entre ellas.', icon: Atom },
  { name: 'Familiar', description: 'Valoro a mi familia y los momentos compartidos con las personas que quiero.', icon: Heart },
]

type FavoriteColor = { name: string; base: string; highlight: string; glow: string }

export const favoriteColors: FavoriteColor[] = [
  { name: 'Azul', base: '#0066FF', highlight: '#00C8FF', glow: '#00AAFF' },
  { name: 'Negro', base: '#101010', highlight: '#343434', glow: '#9DA8B9' },
  { name: 'Rojo', base: '#DC2626', highlight: '#FF5555', glow: '#FF5555' },
  { name: 'Anaranjado', base: '#F97316', highlight: '#FFB347', glow: '#FF9D46' },
  { name: 'Gris', base: '#808080', highlight: '#BFC5CC', glow: '#BFC5CC' },
  { name: 'Dorado', base: '#D4AF37', highlight: '#FFD978', glow: '#FFD978' },
  { name: 'Blanco', base: '#FFFFFF', highlight: '#E2E8F0', glow: '#DDE7F7' },
]
