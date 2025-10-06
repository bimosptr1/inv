'use client'
import { motion } from 'framer-motion';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { y: 30, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.6 },
  },
};

export default function FirstHome() {

  let date = '10 . 01 . 26'

  return (
    <motion.div 
      className="min-h-screen p-8 flex flex-col justify-center items-center text-center"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.h2 
        variants={itemVariants}
        className="text-3xl font-bold mb-4 text-amber-800"
      >
        The Weeding of
      </motion.h2>

      <motion.div 
        variants={itemVariants}
        className="text-3xl font-bold mb-4 text-amber-800"
      >
        Fikha & Bimo
      </motion.div>
      
      <motion.p 
        variants={itemVariants}
        className="text-lg text-gray-600 mb-6"
      >
        {date}
      </motion.p>
      
      <motion.div
        variants={itemVariants}
        className="w-32 h-32 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full"
        animate={{
          rotate: [0, 360],
          scale: [1, 1.1, 1],
        }}
        transition={{
          rotate: { duration: 10, repeat: Infinity, ease: 'linear' },
          scale: { duration: 2, repeat: Infinity, ease: 'easeInOut' },
        }}
      />
    </motion.div>
  );
}