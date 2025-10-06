import React from 'react'
import { motion } from 'framer-motion';

const Acara = () => {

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

  return (
    <motion.div
      className="min-h-screen p-8 flex flex-col justify-center items-center text-center"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >

      <motion.div
        variants={itemVariants}
        className="text-lg text-gray-600 mb-6"
      >
        <motion.p
          className="text-lg text-gray-600 mb-6"
        >
          AKAD NIKAH
        </motion.p>
        <motion.p
          className="text-lg text-gray-600 mb-6"
        >
          Sabtu, 10 Januari 2026
        </motion.p>
        <motion.p
          className="text-lg text-gray-600 mb-6"
        >
          GRAHA ADHYA WICAKSANA
        </motion.p>
      </motion.div>

      <motion.div
        variants={itemVariants}
        className="text-lg text-gray-600 mb-6"
      >
        <motion.p
          className="text-lg text-gray-600 mb-6"
        >
          RESEPSI
        </motion.p>
        <motion.p
          className="text-lg text-gray-600 mb-6"
        >
          Sabtu, 10 Januari 2026
        </motion.p>
        <motion.p
          className="text-lg text-gray-600 mb-6"
        >
          GRAHA ADHYA WICAKSANA
        </motion.p>
      </motion.div>





    </motion.div>
  )
}

export default Acara
