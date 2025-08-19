import { Project, Skill, Experience, Education } from '../types';

export const projects: Project[] = [
  {
    id: '1',
    title: 'E-commerce Platform',
    description: 'Plataforma completa de comercio electrónico con React, Node.js y MongoDB',
    technologies: ['React', 'Node.js', 'MongoDB', 'Express', 'Stripe'],
    image: '/api/placeholder/400/300',
    githubUrl: 'https://github.com/davidgarcia/ecommerce',
    liveUrl: 'https://ecommerce-demo.com',
    featured: true
  },
  {
    id: '2',
    title: 'Task Management App',
    description: 'Aplicación de gestión de tareas con drag & drop y colaboración en tiempo real',
    technologies: ['React', 'TypeScript', 'Socket.io', 'PostgreSQL'],
    image: '/api/placeholder/400/300',
    githubUrl: 'https://github.com/davidgarcia/taskapp',
    liveUrl: 'https://taskapp-demo.com',
    featured: true
  },
  {
    id: '3',
    title: 'AI Chat Assistant',
    description: 'Asistente de chat inteligente con integración de OpenAI y procesamiento de lenguaje natural',
    technologies: ['Python', 'OpenAI API', 'FastAPI', 'React', 'WebSocket'],
    image: '/api/placeholder/400/300',
    githubUrl: 'https://github.com/davidgarcia/ai-chat',
    featured: true
  }
];

export const skills: Skill[] = [
  { id: '1', name: 'React', level: 95, category: 'frontend', icon: '⚛️' },
  { id: '2', name: 'TypeScript', level: 90, category: 'frontend', icon: '📘' },
  { id: '3', name: 'Node.js', level: 88, category: 'backend', icon: '🟢' },
  { id: '4', name: 'Python', level: 85, category: 'backend', icon: '🐍' },
  { id: '5', name: 'PostgreSQL', level: 82, category: 'database', icon: '🐘' },
  { id: '6', name: 'MongoDB', level: 80, category: 'database', icon: '🍃' },
  { id: '7', name: 'Docker', level: 75, category: 'devops', icon: '🐳' },
  { id: '8', name: 'AWS', level: 70, category: 'devops', icon: '☁️' },
  { id: '9', name: 'Git', level: 92, category: 'tools', icon: '📝' },
  { id: '10', name: 'Figma', level: 78, category: 'tools', icon: '🎨' }
];

export const experience: Experience[] = [
  {
    id: '1',
    company: 'TechCorp Solutions',
    position: 'Senior Full Stack Developer',
    startDate: '2022-01',
    endDate: '2024-01',
    description: 'Desarrollo de aplicaciones web escalables y mantenimiento de sistemas legacy',
    achievements: [
      'Lideré el desarrollo de 3 aplicaciones web con React y Node.js',
      'Reduje el tiempo de carga en un 40% optimizando consultas de base de datos',
      'Implementé CI/CD con GitHub Actions y Docker'
    ],
    technologies: ['React', 'Node.js', 'PostgreSQL', 'Docker', 'AWS'],
    location: 'Madrid, España'
  },
  {
    id: '2',
    company: 'StartupXYZ',
    position: 'Frontend Developer',
    startDate: '2020-06',
    endDate: '2021-12',
    description: 'Desarrollo de interfaces de usuario modernas y responsivas',
    achievements: [
      'Desarrollé 5 componentes reutilizables que aceleraron el desarrollo',
      'Implementé testing automatizado con Jest y React Testing Library',
      'Mejoré la accesibilidad alcanzando estándares WCAG 2.1 AA'
    ],
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Jest'],
    location: 'Barcelona, España'
  }
];

export const education: Education[] = [
  {
    id: '1',
    institution: 'Universidad Politécnica de Madrid',
    degree: 'Ingeniero Informático',
    field: 'Ingeniería Informática',
    startDate: '2016-09',
    endDate: '2020-06',
    description: 'Especialización en desarrollo de software y sistemas distribuidos'
  },
  {
    id: '2',
    institution: 'Ironhack',
    degree: 'Bootcamp Full Stack Development',
    field: 'Desarrollo Web',
    startDate: '2020-01',
    endDate: '2020-03',
    description: 'Programa intensivo de desarrollo web con tecnologías modernas'
  }
];
