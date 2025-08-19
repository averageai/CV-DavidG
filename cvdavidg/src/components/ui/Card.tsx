import React from 'react';
import { motion } from 'framer-motion';

interface CardProps {
  children: React.ReactNode;
  variant?: 'glass' | 'neo' | 'solid';
  className?: string;
  onClick?: () => void;
}

const Card: React.FC<CardProps> = ({
  children,
  variant = 'glass',
  className = '',
  onClick
}) => {
  const baseClasses = 'rounded-xl p-6 transition-all duration-300';
  
  const variants = {
    glass: 'glass backdrop-blur-md',
    neo: 'neo-light dark:neo-dark',
    solid: 'bg-white dark:bg-slate-800 shadow-lg border border-gray-200 dark:border-slate-700'
  };
  
  const classes = `${baseClasses} ${variants[variant]} ${className}`;
  
  return (
    <motion.div
      className={classes}
      onClick={onClick}
      whileHover={{ y: -5, scale: 1.02 }}
      transition={{ duration: 0.3 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      {children}
    </motion.div>
  );
};

export default Card;
