import React from 'react';
import { motion } from 'framer-motion';

interface CardProps {
  children: React.ReactNode;
  variant?: 'glass' | 'neo' | 'solid';
  className?: string;
  hover?: boolean;
  onClick?: () => void;
}

const Card: React.FC<CardProps> = ({
  children,
  variant = 'glass',
  className = '',
  hover = true,
  onClick
}) => {
  const baseClasses = 'rounded-xl p-6 transition-all duration-300';
  
  const variants = {
    glass: 'glass dark:glass-dark',
    neo: 'neo-light dark:neo-dark',
    solid: 'bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700'
  };
  
  const hoverClasses = hover ? 'card-hover' : '';
  const classes = `${baseClasses} ${variants[variant]} ${hoverClasses} ${className}`;
  
  return (
    <motion.div
      className={classes}
      onClick={onClick}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      whileHover={hover ? { y: -5 } : {}}
    >
      {children}
    </motion.div>
  );
};

export default Card;

