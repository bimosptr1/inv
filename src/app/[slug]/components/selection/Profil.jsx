import React from 'react'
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

const Profil = () => {
  return (
    <motion.div
      className="min-h-screen p-8 flex flex-col justify-center items-center text-center"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >

      <motion.p
        variants={itemVariants}
        className="text-lg text-gray-600 mb-6"
      >
        Assalamu'alaikum Warahmatullaahi Wabarakaatuh
      </motion.p>
      <motion.p
        variants={itemVariants}
        className="text-lg text-gray-600 mb-6"
      >
        Maha Suci Allah yang telah menciptakan makhluk-Nya berpasang-pasangan. Ya Allah semoga ridho-Mu tercurah mengiringi pernikahan kami.
      </motion.p>

      <motion.div
        variants={itemVariants}
        className="text-lg text-gray-600 mb-6"
      >
        <motion.p
          variants={itemVariants}
          className="text-lg text-gray-600 mb-6"
        >
          Fikha Alievia
        </motion.p>
        <motion.p
          variants={itemVariants}
          className="text-lg text-gray-600 mb-6"
        >
          Putri dari Bapak M. Sulthon & Ibu Rovie
        </motion.p>
      </motion.div>

      <motion.div
        variants={itemVariants}
        className="text-lg text-gray-600 mb-6"
      >
        <motion.p
          variants={itemVariants}
          className="text-lg text-gray-600 mb-6"
        >
          Muhammad Bimo Saputro
        </motion.p>
        <motion.p
          variants={itemVariants}
          className="text-lg text-gray-600 mb-6"
        >
          Putri dari Bapak Ismiyanto & Ibu Saminah
        </motion.p>
      </motion.div>



    </motion.div>
  )
}

export default Profil
