'use client'
import { memo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const navVariants = {
  hidden: { 
    y: 100, 
    opacity: 0,
    backdropFilter: 'blur(0px)',
  },
  visible: {
    y: 0,
    opacity: 1,
    backdropFilter: 'blur(10px)',
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const buttonVariants = {
  hidden: { scale: 0, opacity: 0 },
  visible: {
    scale: 1,
    opacity: 1,
    transition: { 
      type: 'spring',
      stiffness: 300,
      damping: 25,
    },
  },
  hover: {
    scale: 1.1,
    backgroundColor: '#f3f4f6',
    transition: { duration: 0.2 },
  },
  tap: { scale: 0.9 },
};

const MobileNavigation = memo(function MobileNavigation({ 
  sections, 
  onBackClick, 
  onSectionClick 
}) {
  const [activeSection, setActiveSection] = useState('home');

  const handleSectionClick = (sectionId) => {
    setActiveSection(sectionId);
    onSectionClick(sectionId);
  };

  return (
    <motion.nav 
      className="absolute bottom-0 w-full bg-white/90 backdrop-blur-md shadow-lg py-3 px-4 flex justify-between items-center border-t border-gray-200"
      variants={navVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.button 
        onClick={onBackClick}
        variants={buttonVariants}
        whileHover="hover"
        whileTap="tap"
        className="p-3 rounded-full transition-colors duration-200"
        aria-label="Kembali ke halaman awal"
      >
        <motion.span
          animate={{ x: [-2, 0, -2] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="text-lg font-bold text-amber-600"
        >
          {'<<'}
        </motion.span>
      </motion.button>
      
      {sections.map((section) => (
        <motion.div 
          className="flex flex-1 justify-center" 
          key={section.id}
          variants={buttonVariants}
        >
          <motion.button
            className={`flex flex-col items-center p-2 rounded-lg transition-all duration-200 ${
              activeSection === section.id ? 'bg-amber-100 text-amber-600' : 'text-gray-600'
            }`}
            onClick={() => handleSectionClick(section.id)}
            whileHover="hover"
            whileTap="tap"
            aria-label={`Pergi ke ${section.label}`}
          >
            <motion.svg 
              xmlns="http://www.w3.org/2000/svg" 
              className="h-5 w-5" 
              fill="none" 
              viewBox="0 0 24 24" 
              stroke="currentColor"
              animate={activeSection === section.id ? { 
                rotate: [0, 5, -5, 0],
                scale: [1, 1.1, 1],
              } : {}}
              transition={{ duration: 0.5 }}
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth="2" 
                d="M3 12h18M3 6h18M3 18h18" 
              />
            </motion.svg>
            <span className="text-xs mt-1 font-medium">{section.label}</span>
            
            <AnimatePresence>
              {activeSection === section.id && (
                <motion.div
                  className="absolute -bottom-1 w-1 h-1 bg-amber-600 rounded-full"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  transition={{ duration: 0.2 }}
                />
              )}
            </AnimatePresence>
          </motion.button>
        </motion.div>
      ))}
    </motion.nav>
  );
});

export default MobileNavigation;