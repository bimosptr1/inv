'use client'
import { memo } from 'react';
import { motion } from 'framer-motion';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.3,
      delayChildren: 0.2,
    },
  },
  exit: {
    opacity: 0,
    scale: 0.8,
    transition: { duration: 0.4 },
  },
};

const itemVariants = {
  hidden: { y: 30, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.8, ease: 'easeOut' },
  },
};

const buttonVariants = {
  hidden: { scale: 0, opacity: 0 },
  visible: {
    scale: 1,
    opacity: 1,
    transition: { 
      delay: 0.8,
      type: 'spring',
      stiffness: 200,
      damping: 20,
    },
  },
  hover: {
    scale: 1.05,
    boxShadow: '0 10px 25px rgba(0,0,0,0.2)',
    transition: { duration: 0.2 },
  },
  tap: {
    scale: 0.98,
  },
};

const FirstScreen = memo(function FirstScreen({ guestName, onEnter }) {
  return (
    <motion.div 
      className="h-screen flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-amber-100 to-amber-300"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
    >
      {/* Decorative background elements */}
      <motion.div
        className="absolute top-10 left-10 w-20 h-20 bg-amber-400 rounded-full opacity-20"
        animate={{
          y: [0, -20, 0],
          rotate: [0, 180, 360],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
      <motion.div
        className="absolute bottom-20 right-10 w-16 h-16 bg-amber-500 rounded-full opacity-20"
        animate={{
          y: [0, 20, 0],
          rotate: [360, 180, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
      
      <motion.div
        variants={itemVariants}
        className="mb-8"
      >
        <motion.h1 
          className="text-lg font-bold mb-4 text-amber-800"
          animate={{
            textShadow: [
              '0 0 0 rgba(0,0,0,0)',
              '0 2px 4px rgba(0,0,0,0.1)',
              '0 0 0 rgba(0,0,0,0)',
            ],
          }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          Undangan Pernikahan
        </motion.h1>
        <motion.div 
          className="text-2xl font-bold mb-4 text-amber-800"
          animate={{
            textShadow: [
              '0 0 0 rgba(0,0,0,0)',
              '0 2px 4px rgba(0,0,0,0.1)',
              '0 0 0 rgba(0,0,0,0)',
            ],
          }}
          transition={{ duration: 3, repeat: Infinity }}
        >
        Fikha dan Bimo
        </motion.div>

        <motion.div
          className="w-24 h-1 bg-amber-600 mx-auto rounded-full"
          initial={{ width: 0 }}
          animate={{ width: 96 }}
          transition={{ delay: 1, duration: 0.8 }}
        />
      </motion.div>

      {guestName && (
        <motion.div
          variants={itemVariants}
          className="mb-8"
        >
          <p className="text-xl text-amber-700 font-medium">Kepada Yth.</p>
          <motion.p 
            className="text-2xl font-bold text-amber-800 capitalize mt-2"
            animate={{
              color: ['#92400e', '#d97706', '#92400e'],
            }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            {guestName.replace(/-/g, ' ')}
          </motion.p>
        </motion.div>
      )}

      <motion.p
        variants={itemVariants}
        className="text-lg text-amber-700 mb-8 max-w-sm leading-relaxed"
      >
        di Tempat
      </motion.p>

      <motion.button
        onClick={onEnter}
        variants={buttonVariants}
        whileHover="hover"
        whileTap="tap"
        className="bg-gradient-to-r from-amber-600 to-amber-700 text-white px-8 py-4 rounded-full font-semibold text-lg shadow-lg"
      >
        <motion.span
          animate={{
            opacity: [1, 0.7, 1],
          }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          Buka Undangan ✨
        </motion.span>
      </motion.button>

      {/* Floating particles effect */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 bg-amber-400 rounded-full opacity-60"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -100, 0],
            x: [0, Math.random() * 50 - 25, 0],
            opacity: [0.6, 0, 0.6],
          }}
          transition={{
            duration: 3 + Math.random() * 2,
            repeat: Infinity,
            delay: Math.random() * 2,
          }}
        />
      ))}
    </motion.div>
  );
});

export default FirstScreen;