import { Project, Skill, Experience, Education } from '../types';

export const projects: Project[] = [
  {
    id: '1',
    title: 'E-Commerce Platform',
    description: 'Plataforma completa de comercio electrónico con React, Node.js y MongoDB. Incluye sistema de pagos, gestión de inventario y panel de administración.',
    technologies: ['React', 'Node.js', 'MongoDB', 'Stripe', 'Redux'],
    image: '/projects/ecommerce.jpg',
    github: 'https://github.com/davidg/ecommerce',
    live: 'https://ecommerce-demo.com',
    featured: true
  },
  {
    id: '2',
    title: 'AI Chat Assistant',
    description: 'Asistente de chat inteligente con integración de OpenAI GPT-4. Interfaz moderna con chat en tiempo real y historial de conversaciones.',
    technologies: ['React', 'TypeScript', 'OpenAI API', 'Socket.io', 'Tailwind'],
    image: '/projects/ai-chat.jpg',
    github: 'https://github.com/davidg/ai-chat',
    live: 'https://ai-chat-demo.com',
    featured: true
  },
  {
    id: '3',
    title: 'Task Management App',
    description: 'Aplicación de gestión de tareas con drag & drop, notificaciones push y sincronización en tiempo real entre dispositivos.',
    technologies: ['React', 'Firebase', 'Framer Motion', 'PWA', 'IndexedDB'],
    image: '/projects/task-manager.jpg',
    github: 'https://github.com/davidg/task-manager',
    live: 'https://task-manager-demo.com',
    featured: false
  },
  {
    id: '4',
    title: 'Crypto Portfolio Tracker',
    description: 'Tracker de portafolio de criptomonedas con gráficos en tiempo real, alertas de precio y análisis de rendimiento.',
    technologies: ['React', 'Chart.js', 'WebSocket', 'CoinGecko API', 'Docker'],
    image: '/projects/crypto-tracker.jpg',
    github: 'https://github.com/davidg/crypto-tracker',
    live: 'https://crypto-tracker-demo.com',
    featured: false
  }
];

export const skills: Skill[] = [
  // Frontend
  { name: 'React', level: 95, category: 'frontend', icon: '⚛️' },
  { name: 'TypeScript', level: 90, category: 'frontend', icon: '📘' },
  { name: 'Next.js', level: 85, category: 'frontend', icon: '⚡' },
  { name: 'Tailwind CSS', level: 90, category: 'frontend', icon: '🎨' },
  { name: 'Framer Motion', level: 80, category: 'frontend', icon: '🎭' },
  
  // Backend
  { name: 'Node.js', level: 88, category: 'backend', icon: '🟢' },
  { name: 'Express.js', level: 85, category: 'backend', icon: '🚂' },
  { name: 'Python', level: 75, category: 'backend', icon: '🐍' },
  { name: 'FastAPI', level: 70, category: 'backend', icon: '⚡' },
  
  // Database
  { name: 'MongoDB', level: 82, category: 'database', icon: '🍃' },
  { name: 'PostgreSQL', level: 78, category: 'database', icon: '🐘' },
  { name: 'Redis', level: 70, category: 'database', icon: '🔴' },
  
  // DevOps
  { name: 'Docker', level: 75, category: 'devops', icon: '🐳' },
  { name: 'AWS', level: 70, category: 'devops', icon: '☁️' },
  { name: 'CI/CD', level: 80, category: 'devops', icon: '🔄' },
  
  // Tools
  { name: 'Git', level: 90, category: 'tools', icon: '📝' },
  { name: 'VS Code', level: 95, category: 'tools', icon: '💻' },
  { name: 'Figma', level: 65, category: 'tools', icon: '🎨' }
];

export const experience: Experience[] = [
  {
    id: '1',
    company: 'TechCorp Solutions',
    position: 'Senior Full Stack Developer',
    startDate: '2023-01',
    endDate: '2024-12',
    description: 'Lideré el desarrollo de aplicaciones web escalables utilizando React, Node.js y tecnologías cloud. Implementé arquitecturas microservicios y optimicé el rendimiento de aplicaciones críticas.',
    technologies: ['React', 'Node.js', 'MongoDB', 'AWS', 'Docker'],
    achievements: [
      'Reduje el tiempo de carga de la aplicación principal en un 60%',
      'Implementé CI/CD pipeline que redujo el tiempo de deployment en un 80%',
      'Mentoré a 3 desarrolladores junior en mejores prácticas'
    ]
  },
  {
    id: '2',
    company: 'StartupXYZ',
    position: 'Frontend Developer',
    startDate: '2021-06',
    endDate: '2022-12',
    description: 'Desarrollé interfaces de usuario modernas y responsivas para aplicaciones SaaS. Trabajé en estrecha colaboración con diseñadores UX/UI para crear experiencias de usuario excepcionales.',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    achievements: [
      'Desarrollé 5 componentes reutilizables que aceleraron el desarrollo en un 40%',
      'Implementé PWA que mejoró la retención de usuarios móviles en un 35%',
      'Optimicé el bundle size reduciendo el tiempo de carga inicial en un 50%'
    ]
  },
  {
    id: '3',
    company: 'Digital Agency ABC',
    position: 'Junior Developer',
    startDate: '2020-01',
    endDate: '2021-05',
    description: 'Participé en el desarrollo de sitios web y aplicaciones para clientes diversos. Aprendí las mejores prácticas de desarrollo web y trabajo en equipo.',
    technologies: ['JavaScript', 'React', 'CSS3', 'HTML5', 'Git'],
    achievements: [
      'Desarrollé 15+ sitios web para clientes satisfechos',
      'Aprendí metodologías ágiles y trabajo en equipo',
      'Contribuí a la mejora de procesos de desarrollo'
    ]
  }
];

export const education: Education[] = [
  {
    id: '1',
    institution: 'Universidad Tecnológica',
    degree: 'Ingeniería en Sistemas Computacionales',
    field: 'Computer Science',
    startDate: '2016-08',
    endDate: '2020-06',
    description: 'Especialización en desarrollo de software y arquitectura de sistemas. Proyecto final: Plataforma de gestión de inventario inteligente.'
  },
  {
    id: '2',
    institution: 'Platzi',
    degree: 'Certificación Full Stack',
    field: 'Web Development',
    startDate: '2020-01',
    endDate: '2020-12',
    description: 'Programa intensivo de desarrollo web full stack con tecnologías modernas.'
  },
  {
    id: '3',
    institution: 'Coursera',
    degree: 'Machine Learning Specialization',
    field: 'Artificial Intelligence',
    startDate: '2021-03',
    endDate: '2021-09',
    description: 'Especialización en machine learning y algoritmos de inteligencia artificial.'
  }
];

