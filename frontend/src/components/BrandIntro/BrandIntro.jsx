import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function BrandIntro() {
  const navigate = useNavigate();
  const [showIntro, setShowIntro] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowIntro(false);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!showIntro) {
      const redirect = setTimeout(() => navigate('/login', { replace: true }), 500);
      return () => clearTimeout(redirect);
    }
  }, [showIntro, navigate]);

  if (!showIntro) {
    return (
      <motion.div
        initial={{ opacity: 1 }}
        animate={{ opacity: 0 }}
        transition={{ duration: 0.5 }}
        className="fixed inset-0 bg-[#0f172a] flex items-center justify-center z-50"
      />
    );
  }

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: showIntro ? 1 : 0 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-0 z-50 overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #0f172a 0%, #1e3a8a 100%)',
      }}
    >
      {/* Golden vertical light beam */}
      <motion.div
        initial={{ scaleY: 0, opacity: 0 }}
        animate={{ scaleY: 1, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="absolute left-1/2 top-0 -translate-x-1/2 w-1 h-full origin-top"
        style={{
          background: 'linear-gradient(180deg, transparent 0%, rgba(212,175,55,0.6) 30%, rgba(212,175,55,0.9) 50%, rgba(212,175,55,0.6) 70%, transparent 100%)',
          boxShadow: '0 0 60px 20px rgba(212,175,55,0.4)',
        }}
      />

      {/* Letter V particle formation */}
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center"
      >
        <motion.span
          initial={{ letterSpacing: '2em', opacity: 0 }}
          animate={{ letterSpacing: '0.05em', opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6, ease: 'easeOut' }}
          className="text-7xl md:text-8xl font-serif font-semibold text-accent"
          style={{
            fontFamily: "'Playfair Display', serif",
            textShadow: '0 0 40px rgba(212,175,55,0.6), 0 0 80px rgba(212,175,55,0.3)',
          }}
        >
          Vaultéa
        </motion.span>

        {/* Shimmer overlay */}
        <motion.div
          initial={{ x: '-100%' }}
          animate={{ x: '100%' }}
          transition={{ duration: 1.2, delay: 1.2, ease: 'easeInOut' }}
          className="absolute inset-0 pointer-events-none overflow-hidden"
          style={{ width: '200%' }}
        >
          <div
            className="w-1/2 h-full"
            style={{
              background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.15), transparent)',
            }}
          />
        </motion.div>
      </motion.div>

      {/* Ambient glow */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.8 }}
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, transparent 0%, rgba(212,175,55,0.05) 70%)',
        }}
      />
    </motion.div>
  );
}
