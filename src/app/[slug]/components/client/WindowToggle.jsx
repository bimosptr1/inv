'use client'
import { motion, AnimatePresence } from 'framer-motion';
import FirstScreen from '../selection/FirstScreen';
import { useWindowState } from '@/app/hooks/useWindowState';
import MainContent from './MainContent';

const slideVariants = {
  initial: {
    x: '100%',
    opacity: 0,
  },
  animate: {
    x: 0,
    opacity: 1,
  },
  exit: {
    x: '-100%',
    opacity: 0,
  },
};

const fadeVariants = {
  initial: {
    opacity: 0,
    scale: 0.8,
  },
  animate: {
    opacity: 1,
    scale: 1,
  },
  exit: {
    opacity: 0,
    scale: 1.1,
  },
};

export default function WindowToggle({ guestName }) {
  const { isFirstScreen, showMainContent, showFirstScreen } = useWindowState();
  
  return (
    <div className="relative h-screen overflow-hidden">
      <AnimatePresence mode="wait">
        {isFirstScreen ? (
          <motion.div
            key="first-screen"
            variants={fadeVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ 
              duration: 0.6, 
              ease: [0.4, 0.0, 0.2, 1] // Custom easing
            }}
            className="absolute inset-0"
          >
            <FirstScreen
              guestName={guestName}
              onEnter={showMainContent} 
            />
          </motion.div>
        ) : (
          <motion.div
            key="main-content"
            variants={slideVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ 
              duration: 0.8, 
              ease: [0.4, 0.0, 0.2, 1],
              delay: 0.1 
            }}
            className="absolute inset-0"
          >
            <MainContent onBack={showFirstScreen} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
