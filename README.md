# David García - Portfolio CV

Un portfolio profesional moderno y cutting-edge construido con React 18, TypeScript y las últimas tecnologías web.

## 🚀 Características

- **React 18 + TypeScript** - Desarrollo moderno y type-safe
- **Vite** - Bundler ultra-rápido para desarrollo
- **Tailwind CSS** - Framework CSS utility-first
- **Framer Motion** - Animaciones fluidas y profesionales
- **React Three Fiber** - Animaciones 3D con partículas
- **Recharts** - Gráficos interactivos para habilidades
- **Zustand** - State management ligero y eficiente
- **React Hook Form** - Formularios con validación
- **Multi-idioma** - Soporte para Español e Inglés
- **Dark/Light Mode** - Tema dinámico con persistencia
- **Responsive Design** - Mobile-first y completamente responsivo
- **Glassmorphism & Neomorphism** - Efectos visuales modernos

## 🛠️ Tech Stack

### Frontend
- React 18
- TypeScript
- Vite
- Tailwind CSS
- Framer Motion
- Lucide React (Iconos)

### 3D & Gráficos
- React Three Fiber
- Three.js
- Recharts
- Maath (Matemáticas)

### State Management & Forms
- Zustand
- React Hook Form
- Yup (Validación)

### Utilidades
- React Router DOM
- React Intersection Observer

## 📦 Instalación

1. **Clonar el repositorio**
```bash
git clone https://github.com/davidg/cv-portfolio.git
cd cv-portfolio
```

2. **Instalar dependencias**
```bash
npm install
```

3. **Ejecutar en desarrollo**
```bash
npm run dev
```

4. **Construir para producción**
```bash
npm run build
```

5. **Previsualizar build**
```bash
npm run preview
```

## 🏗️ Estructura del Proyecto

```
src/
├── components/
│   ├── ui/           # Componentes base (Button, Card, etc.)
│   ├── sections/     # Secciones principales (Hero, About, etc.)
│   ├── interactive/  # Componentes interactivos únicos
│   └── layout/       # Header, Footer, etc.
├── hooks/           # Custom hooks
├── store/           # Zustand stores
├── utils/           # Utilidades y constantes
├── data/            # Datos del CV en JSON
└── types/           # TypeScript types
```

## 🎨 Características de Diseño

### Efectos Visuales
- **Glassmorphism**: Efectos de cristal con backdrop-blur
- **Neomorphism**: Sombras suaves y efectos 3D
- **Gradientes Dinámicos**: Cambian con el scroll y movimiento del mouse
- **Micro-interacciones**: Animaciones sutiles en cada elemento

### Animaciones
- **Partículas 3D**: Campo de estrellas animado en el Hero
- **Scroll Animations**: Elementos que aparecen al hacer scroll
- **Hover Effects**: Efectos interactivos en cards y botones
- **Page Transitions**: Transiciones suaves entre secciones

### Responsive Design
- **Mobile-first**: Diseño optimizado para móviles
- **Breakpoints**: Adaptable a tablets y desktop
- **Touch-friendly**: Interacciones optimizadas para touch

## 🌐 Multi-idioma

El portfolio soporta múltiples idiomas con traducciones completas:

- **Español** (por defecto)
- **Inglés**

Las traducciones se manejan a través del store de Zustand y se persisten en localStorage.

## 🎯 Secciones Principales

1. **Hero Section** - Presentación con animación de partículas 3D
2. **About** - Información personal con estadísticas animadas
3. **Experience** - Timeline interactivo con modals
4. **Projects** - Cards 3D con preview de proyectos
5. **Skills** - Gráfico radar interactivo con filtros
6. **Contact** - Formulario funcional con validación

## 🔧 Configuración

### Personalización de Datos

Edita los archivos en `src/data/` para personalizar:

- `cvData.ts` - Proyectos, habilidades, experiencia
- `translations.ts` - Traducciones multi-idioma

### Estilos

Los estilos se configuran en:

- `tailwind.config.js` - Configuración de Tailwind
- `src/index.css` - Estilos globales y componentes

### Variables de Entorno

Crea un archivo `.env` para configuraciones:

```env
VITE_APP_TITLE=David García - Portfolio
VITE_APP_DESCRIPTION=Full Stack Developer Portfolio
```

## 🚀 Deployment

### Vercel (Recomendado)
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm run build
# Subir carpeta dist/ a Netlify
```

### GitHub Pages
```bash
npm run build
# Configurar GitHub Actions para deployment automático
```

## 📱 Performance

- **Lazy Loading**: Componentes cargados bajo demanda
- **Code Splitting**: Separación automática de bundles
- **Image Optimization**: Optimización de imágenes
- **Caching**: Estrategias de cache eficientes

## 🔒 Accesibilidad

- **WCAG 2.1 AA**: Cumplimiento de estándares de accesibilidad
- **Keyboard Navigation**: Navegación completa por teclado
- **Screen Reader**: Compatible con lectores de pantalla
- **Focus Management**: Gestión adecuada del foco

## 🤝 Contribuir

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT - ver el archivo [LICENSE](LICENSE) para detalles.

## 📞 Contacto

- **Email**: david@example.com
- **LinkedIn**: [David García](https://linkedin.com/in/davidg)
- **GitHub**: [@davidg](https://github.com/davidg)

---

⭐ Si te gusta este proyecto, ¡dale una estrella en GitHub!
