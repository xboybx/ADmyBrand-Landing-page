import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const Hero = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const mainVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.5,
        staggerChildren: 0.2,
      },
    },
  };

  const childVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 12,
      },
    },
  };

  return (
    <div
      ref={containerRef}
      className="relative min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900"
    >
      {/* Animated background shapes */}
      <div className="absolute inset-0 overflow-hidden opacity-75">
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-purple-500/20 rounded-full mix-blend-multiply filter blur-3xl animate-blob"></div>
        <div className="absolute top-40 -right-40 w-96 h-96 bg-yellow-500/20 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-40 left-40 w-96 h-96 bg-pink-500/20 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-4000"></div>
      </div>

      <motion.div
        initial="hidden"
        animate="visible"
        variants={mainVariants}
        className="relative min-h-screen flex items-center justify-center px-4"
        style={{
          translateY: useTransform(scrollYProgress, [0, 1], [0, 200]),
          opacity: useTransform(scrollYProgress, [0, 0.8], [1, 0]),
        }}
      >
        <div className="max-w-6xl w-full text-center">
          <motion.span
            variants={childVariants}
            className="inline-block mb-6 text-sm font-semibold tracking-widest text-violet-300/90 uppercase"
          >
            Welcome to
          </motion.span>

          <motion.h1
            variants={childVariants}
            className="font-sora text-7xl md:text-8xl xl:text-9xl font-extrabold mb-8 tracking-tight leading-none"
          >
            <span className="inline-block bg-gradient-to-r from-white via-violet-200 to-fuchsia-200 text-transparent bg-clip-text">
              ADmy
            </span>
            <span className="inline-block bg-gradient-to-r from-violet-400 to-fuchsia-300 text-transparent bg-clip-text">
              Brand
            </span>
          </motion.h1>

          <motion.p
            variants={childVariants}
            className="text-xl md:text-2xl mb-12 text-slate-300/90 font-light max-w-3xl mx-auto leading-relaxed"
          >
            Your trusted partner in digital marketing and branding solutions for
            the modern age
          </motion.p>

          <motion.div
            variants={childVariants}
            className="flex flex-wrap gap-4 justify-center"
          >
            <motion.button
              whileHover={{ scale: 1.05, y: -5 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-purple-900 px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 shadow-lg hover:shadow-xl hover:shadow-purple-500/20"
            >
              Get Started
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05, y: -5 }}
              whileTap={{ scale: 0.95 }}
              className="bg-purple-900/30 backdrop-blur-sm text-white border border-purple-500/30 px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 hover:bg-purple-900/50"
            >
              Learn More
            </motion.button>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};

export default Hero;
