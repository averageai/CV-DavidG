import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';
import useAppStore from '../../store/useAppStore';
import { translations } from '../../data/translations';
import { skills } from '../../data/cvData';
import Card from '../ui/Card';

const Skills: React.FC = () => {
  const { language } = useAppStore();
  const t = translations[language.code];
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  const categories = [
    { id: 'all', name: 'Todas', color: 'from-primary-500 to-secondary-500' },
    { id: 'frontend', name: t.skills.categories.frontend, color: 'from-blue-500 to-cyan-500' },
    { id: 'backend', name: t.skills.categories.backend, color: 'from-green-500 to-emerald-500' },
    { id: 'database', name: t.skills.categories.database, color: 'from-purple-500 to-pink-500' },
    { id: 'devops', name: t.skills.categories.devops, color: 'from-orange-500 to-red-500' },
    { id: 'tools', name: t.skills.categories.tools, color: 'from-gray-500 to-slate-500' }
  ];

  const filteredSkills = selectedCategory === 'all' 
    ? skills 
    : skills.filter(skill => skill.category === selectedCategory);

  // Prepare data for radar chart (top 8 skills by level)
  const radarData = filteredSkills
    .sort((a, b) => b.level - a.level)
    .slice(0, 8)
    .map(skill => ({
      skill: skill.name,
      level: skill.level,
      fullMark: 100
    }));

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6
      }
    }
  };

  return (
    <section id="skills" className="py-20 bg-white dark:bg-gray-900">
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
              <span className="gradient-text">{t.skills.title}</span>
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400">
              {t.skills.subtitle}
            </p>
          </motion.div>

          {/* Category Filters */}
          <motion.div variants={itemVariants} className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                  selectedCategory === category.id
                    ? `bg-gradient-to-r ${category.color} text-white shadow-lg`
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                }`}
              >
                {category.name}
              </button>
            ))}
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Radar Chart */}
            <motion.div variants={itemVariants} className="order-2 lg:order-1">
              <Card variant="glass" className="p-8">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 text-center">
                  Nivel de Habilidades
                </h3>
                <div className="h-96">
                  <ResponsiveContainer width="100%" height="100%">
                    <RadarChart data={radarData}>
                      <PolarGrid stroke="#374151" />
                      <PolarAngleAxis 
                        dataKey="skill" 
                        tick={{ fill: '#6B7280', fontSize: 12 }}
                        stroke="#374151"
                      />
                      <PolarRadiusAxis 
                        angle={90} 
                        domain={[0, 100]} 
                        tick={{ fill: '#6B7280', fontSize: 10 }}
                        stroke="#374151"
                      />
                      <Radar
                        name="Nivel"
                        dataKey="level"
                        stroke="#0ea5e9"
                        fill="#0ea5e9"
                        fillOpacity={0.3}
                        strokeWidth={2}
                      />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>
              </Card>
            </motion.div>

            {/* Skills List */}
            <motion.div variants={itemVariants} className="order-1 lg:order-2">
              <div className="grid gap-4">
                {filteredSkills.map((skill, index) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, x: 50 }}
                    animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                  >
                    <Card variant="neo" className="p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <span className="text-2xl">{skill.icon}</span>
                          <div>
                            <h4 className="font-semibold text-gray-900 dark:text-white">
                              {skill.name}
                            </h4>
                            <p className="text-sm text-gray-600 dark:text-gray-400 capitalize">
                              {t.skills.categories[skill.category]}
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-lg font-bold text-primary-600 dark:text-primary-400">
                            {skill.level}%
                          </div>
                        </div>
                      </div>
                      
                      {/* Progress Bar */}
                      <div className="mt-3">
                        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                          <motion.div
                            className="bg-gradient-to-r from-primary-500 to-secondary-500 h-2 rounded-full"
                            initial={{ width: 0 }}
                            animate={inView ? { width: `${skill.level}%` } : { width: 0 }}
                            transition={{ delay: index * 0.1 + 0.5, duration: 1, ease: "easeOut" }}
                          />
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Skills Summary */}
          <motion.div variants={itemVariants} className="mt-16">
            <Card variant="glass" className="text-center p-8">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                Resumen de Habilidades
              </h3>
              <div className="grid md:grid-cols-3 gap-8">
                <div>
                  <div className="text-3xl font-bold text-primary-600 dark:text-primary-400 mb-2">
                    {skills.length}
                  </div>
                  <p className="text-gray-600 dark:text-gray-400">Tecnologías Dominadas</p>
                </div>
                <div>
                  <div className="text-3xl font-bold text-secondary-600 dark:text-secondary-400 mb-2">
                    {Math.round(skills.reduce((acc, skill) => acc + skill.level, 0) / skills.length)}%
                  </div>
                  <p className="text-gray-600 dark:text-gray-400">Promedio de Experiencia</p>
                </div>
                <div>
                  <div className="text-3xl font-bold text-green-600 dark:text-green-400 mb-2">
                    {skills.filter(skill => skill.level >= 80).length}
                  </div>
                  <p className="text-gray-600 dark:text-gray-400">Habilidades Avanzadas</p>
                </div>
              </div>
            </Card>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
