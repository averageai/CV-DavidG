import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { User, Code, Building, Award } from 'lucide-react';
import useAppStore from '../../store/useAppStore';
import { translations } from '../../data/translations';
import Card from '../ui/Card';

const About: React.FC = () => {
  const { language } = useAppStore();
  const t = translations[language.code];
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  const stats = [
    {
      icon: <User className="w-8 h-8" />,
      value: 4,
      label: t.about.stats.experience,
      suffix: '+'
    },
    {
      icon: <Code className="w-8 h-8" />,
      value: 25,
      label: t.about.stats.projects,
      suffix: '+'
    },
    {
      icon: <Building className="w-8 h-8" />,
      value: 8,
      label: t.about.stats.companies,
      suffix: '+'
    }
  ];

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
    <section id="about" className="py-20 bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-800">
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
              <span className="gradient-text">{t.about.title}</span>
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              {t.about.subtitle}
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Content */}
            <motion.div variants={itemVariants} className="space-y-6">
              <Card variant="glass" className="text-left">
                <p className="text-lg leading-relaxed text-gray-700 dark:text-gray-300">
                  {t.about.description}
                </p>
              </Card>

              {/* Stats */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {stats.map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    variants={itemVariants}
                    className="text-center"
                  >
                    <Card variant="neo" className="p-6">
                      <div className="flex justify-center mb-4">
                        <div className="p-3 rounded-full bg-primary-100 dark:bg-primary-900 text-primary-600 dark:text-primary-400">
                          {stat.icon}
                        </div>
                      </div>
                      <motion.div
                        className="text-3xl font-bold text-gray-900 dark:text-white mb-2"
                        initial={{ scale: 0 }}
                        animate={inView ? { scale: 1 } : { scale: 0 }}
                        transition={{ delay: 0.5 + index * 0.1, duration: 0.5 }}
                      >
                        {stat.value}{stat.suffix}
                      </motion.div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {stat.label}
                      </p>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Visual Element */}
            <motion.div
              variants={itemVariants}
              className="relative"
            >
              <div className="relative w-full h-96">
                {/* Animated Background */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary-500/20 to-secondary-500/20 rounded-2xl animate-pulse" />
                
                {/* Floating Elements */}
                <motion.div
                  className="absolute top-10 left-10 w-20 h-20 bg-white dark:bg-gray-800 rounded-xl shadow-lg flex items-center justify-center"
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  <Code className="w-8 h-8 text-primary-500" />
                </motion.div>

                <motion.div
                  className="absolute top-32 right-16 w-16 h-16 bg-white dark:bg-gray-800 rounded-full shadow-lg flex items-center justify-center"
                  animate={{ y: [0, 10, 0] }}
                  transition={{ duration: 4, repeat: Infinity, delay: 1 }}
                >
                  <User className="w-6 h-6 text-secondary-500" />
                </motion.div>

                <motion.div
                  className="absolute bottom-20 left-20 w-24 h-24 bg-white dark:bg-gray-800 rounded-xl shadow-lg flex items-center justify-center"
                  animate={{ y: [0, -15, 0] }}
                  transition={{ duration: 3.5, repeat: Infinity, delay: 0.5 }}
                >
                  <Award className="w-10 h-10 text-primary-500" />
                </motion.div>

                <motion.div
                  className="absolute bottom-10 right-10 w-12 h-12 bg-white dark:bg-gray-800 rounded-lg shadow-lg flex items-center justify-center"
                  animate={{ y: [0, 8, 0] }}
                  transition={{ duration: 2.5, repeat: Infinity, delay: 1.5 }}
                >
                  <Building className="w-6 h-6 text-secondary-500" />
                </motion.div>

                {/* Central Element */}
                <motion.div
                  className="absolute inset-0 flex items-center justify-center"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                >
                  <div className="w-32 h-32 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-full flex items-center justify-center shadow-2xl">
                    <div className="w-24 h-24 bg-white dark:bg-gray-800 rounded-full flex items-center justify-center">
                      <span className="text-2xl font-bold gradient-text">DG</span>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
