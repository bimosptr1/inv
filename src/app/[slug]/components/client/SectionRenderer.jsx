'use client'
import { lazy, Suspense } from 'react';
import { motion } from 'framer-motion';
import SectionWrapper from '../ui/SectionWrapper';

// Dynamic imports untuk code splitting
const componentMap = {
  Home: lazy(() => import('../selection/Home')),
  Profil: lazy(() => import('../selection/Profil')),
  Acara: lazy(() => import('../selection/Acara')),
  Galeri: lazy(() => import('../selection/Galeri')),
  Ucapan: lazy(() => import('../selection/Ucapan')),
};

const sectionVariants = {
  hidden: { 
    opacity: 0,
    y: 50,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: 'easeOut',
    },
  },
};

const LoadingSkeleton = ({ label }) => (
  <motion.div 
    className="p-8 text-center"
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
  >
    <motion.div
      className="w-16 h-16 border-4 border-amber-200 border-t-amber-600 rounded-full mx-auto mb-4"
      animate={{ rotate: 360 }}
      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
    />
    <p className="text-amber-600 font-medium">Loading {label}...</p>
  </motion.div>
);

export default function SectionRenderer({ section }) {
  const Component = componentMap[section.component];
  
  return (
    <motion.div
      variants={sectionVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
    >
      <SectionWrapper id={section.id}>
        <Suspense fallback={<LoadingSkeleton label={section.label} />}>
          <Component />
        </Suspense>
      </SectionWrapper>
    </motion.div>
  );
}