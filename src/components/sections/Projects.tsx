import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ExternalLink, Github, Star, Eye, X } from 'lucide-react';
import useAppStore from '../../store/useAppStore';
import { translations } from '../../data/translations';
import { projects } from '../../data/cvData';
import Card from '../ui/Card';
import Button from '../ui/Button';

const Projects: React.FC = () => {
  const { language } = useAppStore();
  const t = translations[language.code];
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6
      }
    }
  };

  const ProjectCard: React.FC<{ project: typeof projects[0] }> = ({ project }) => {
    const [isHovered, setIsHovered] = useState(false);

    return (
      <motion.div
        variants={itemVariants}
        className="group relative"
        onHoverStart={() => setIsHovered(true)}
        onHoverEnd={() => setIsHovered(false)}
      >
        <Card
          variant="glass"
          className="relative overflow-hidden cursor-pointer h-full"
          onClick={() => setSelectedProject(project)}
        >
          {/* Featured Badge */}
          {project.featured && (
            <div className="absolute top-4 right-4 z-10">
              <span className="px-3 py-1 bg-gradient-to-r from-primary-500 to-secondary-500 text-white text-sm font-medium rounded-full flex items-center">
                <Star className="w-4 h-4 mr-1" />
                {t.projects.featured}
              </span>
            </div>
          )}

          {/* Project Image */}
          <div className="relative h-48 mb-6 overflow-hidden rounded-lg">
            <div className="absolute inset-0 bg-gradient-to-br from-primary-500/20 to-secondary-500/20" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                <Eye className="w-8 h-8 text-white" />
              </div>
            </div>
            
            {/* Hover Overlay */}
            <motion.div
              className="absolute inset-0 bg-black/60 flex items-center justify-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: isHovered ? 1 : 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="text-white text-center">
                <p className="text-lg font-semibold mb-2">Ver Detalles</p>
                <p className="text-sm opacity-90">Click para más información</p>
              </div>
            </motion.div>
          </div>

          {/* Content */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-primary-500 transition-colors">
              {project.title}
            </h3>
            
            <p className="text-gray-600 dark:text-gray-400 line-clamp-3">
              {project.description}
            </p>

            {/* Technologies */}
            <div className="flex flex-wrap gap-2">
              {project.technologies.slice(0, 4).map((tech) => (
                <span
                  key={tech}
                  className="px-2 py-1 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 text-xs rounded-full"
                >
                  {tech}
                </span>
              ))}
              {project.technologies.length > 4 && (
                <span className="px-2 py-1 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 text-xs rounded-full">
                  +{project.technologies.length - 4}
                </span>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2 pt-4">
              {project.github && (
                <Button
                  variant="outline"
                  size="sm"
                  icon={<Github className="w-4 h-4" />}
                  onClick={(e) => {
                    e.stopPropagation();
                    window.open(project.github, '_blank');
                  }}
                  className="flex-1"
                >
                  {t.projects.viewCode}
                </Button>
              )}
              {project.live && (
                <Button
                  variant="primary"
                  size="sm"
                  icon={<ExternalLink className="w-4 h-4" />}
                  onClick={(e) => {
                    e.stopPropagation();
                    window.open(project.live, '_blank');
                  }}
                  className="flex-1"
                >
                  {t.projects.viewProject}
                </Button>
              )}
            </div>
          </div>
        </Card>
      </motion.div>
    );
  };

  return (
    <section id="projects" className="py-20 bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-4">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="max-w-6xl mx-auto"
        >
          {/* Header */}
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="gradient-text">{t.projects.title}</span>
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400">
              {t.projects.subtitle}
            </p>
          </motion.div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </motion.div>
      </div>

      {/* Project Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              className="bg-white dark:bg-gray-800 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-8">
                {/* Header */}
                <div className="flex items-start justify-between mb-6">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                        {selectedProject.title}
                      </h3>
                      {selectedProject.featured && (
                        <span className="px-3 py-1 bg-gradient-to-r from-primary-500 to-secondary-500 text-white text-sm font-medium rounded-full flex items-center">
                          <Star className="w-4 h-4 mr-1" />
                          {t.projects.featured}
                        </span>
                      )}
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    icon={<X className="w-5 h-5" />}
                    onClick={() => setSelectedProject(null)}
                  />
                </div>

                {/* Project Image */}
                <div className="relative h-64 mb-6 rounded-lg overflow-hidden bg-gradient-to-br from-primary-500/20 to-secondary-500/20">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mx-auto mb-4">
                        <Eye className="w-10 h-10 text-white" />
                      </div>
                      <p className="text-white font-semibold">Vista previa del proyecto</p>
                    </div>
                  </div>
                </div>

                {/* Description */}
                <div className="mb-6">
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-lg">
                    {selectedProject.description}
                  </p>
                </div>

                {/* Technologies */}
                <div className="mb-6">
                  <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                    Tecnologías Utilizadas
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 bg-primary-100 dark:bg-primary-900 text-primary-800 dark:text-primary-200 text-sm rounded-full"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-4">
                  {selectedProject.github && (
                    <Button
                      variant="outline"
                      icon={<Github className="w-5 h-5" />}
                      onClick={() => window.open(selectedProject.github, '_blank')}
                      className="flex-1"
                    >
                      {t.projects.viewCode}
                    </Button>
                  )}
                  {selectedProject.live && (
                    <Button
                      variant="primary"
                      icon={<ExternalLink className="w-5 h-5" />}
                      onClick={() => window.open(selectedProject.live, '_blank')}
                      className="flex-1"
                    >
                      {t.projects.viewProject}
                    </Button>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projects;
