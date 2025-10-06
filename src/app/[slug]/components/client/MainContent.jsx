'use client'
import { motion } from 'framer-motion';
import { useWindowState } from '@/app/hooks/useWindowState';
import { useScrollTo } from '@/app/hooks/useScrollTo';
import { SECTION_CONFIG } from '@/app/lib/constants';
import SectionRenderer from './SectionRenderer';
import MobileNavigation from './MobileNavigation';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3,
    },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.6 },
  },
};


export default function MainContent({ onBack }) {
  const { scrollToSection } = useScrollTo();
  
  return (
    <motion.div 
      className="flex flex-col relative h-screen"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <div className="flex-1 overflow-auto scroll-smooth">
        {SECTION_CONFIG.map((section, index) => (
          <motion.div
            key={section.id}
            variants={itemVariants}
            custom={index}
          >
            <SectionRenderer section={section} />
          </motion.div>
        ))}
      </div>
      
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 1, duration: 0.6 }}
      >
        <MobileNavigation 
          sections={SECTION_CONFIG}
          onBackClick={onBack}
          onSectionClick={scrollToSection}
        />
      </motion.div>
    </motion.div>
  );
}