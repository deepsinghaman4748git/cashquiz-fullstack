import React from 'react';
import { motion } from 'framer-motion';

export default function Token({ x, y, color }) {
  return (
    <motion.div
      className={`w-6 h-6 rounded-full absolute ${color} shadow-lg`}
      initial={false}
      animate={{ x, y }}
      transition={{ duration: 0.4 }}
    />
  );
}
