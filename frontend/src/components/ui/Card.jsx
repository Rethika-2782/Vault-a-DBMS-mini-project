import { motion } from 'framer-motion';

export default function Card({ children, className = '', hover = true }) {
  return (
    <motion.div
      whileHover={hover ? { scale: 1.02, boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 0 20px rgba(212,175,55,0.2)' } : {}}
      transition={{ duration: 0.3 }}
      className={`bg-white/70 backdrop-blur-xl rounded-2xl p-6 shadow-lg border border-primary/5 ${className}`}
    >
      {children}
    </motion.div>
  );
}
