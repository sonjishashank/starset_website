import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";

const RotatingText = () => {
  const words = ["SYSTEMS", "SOLUTIONS", "INFRASTRUCTURE"];
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % words.length);
    }, 2000); // Change word every 2 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <span className="relative inline-block italic min-w-[200px] sm:min-w-[300px] md:min-w-[400px] lg:min-w-[550px]">
      <AnimatePresence mode="wait">
        <motion.span
          key={currentIndex}
          initial={{ opacity: 0, y: 20, rotateX: -90 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          exit={{ opacity: 0, y: -20, rotateX: 90 }}
          transition={{
            duration: 0.6,
            ease: "easeInOut",
          }}
          className="absolute left-0 top-0 w-full"
          style={{ transformOrigin: "center center" }}
        >
          {words[currentIndex]}
        </motion.span>
      </AnimatePresence>
      {/* Invisible placeholder to maintain layout */}
      <span className="opacity-0" aria-hidden="true">
        INFRASTRUCTURE
      </span>
    </span>
  );
};

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 lg:px-12 pt-24">
      <div className="w-full text-center">
        <div className="max-w-none">
          {/* Main Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-merriweather font-bold text-white leading-tight mb-8 md:mb-12 text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl"
          >
            <span className="block lg:inline">CRAFTING NEXT-GEN </span>
            <RotatingText />
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-gray-400 max-w-5xl mx-auto leading-relaxed mb-12 md:mb-16 font-poppins font-light text-center text-base sm:text-lg md:text-xl lg:text-2xl xl:text-3xl px-4"
          >
            StarSet creates high-performance software, cross-platform 
            applications, IoT systems, and secure digital solutions that help 
            organizations scale faster and operate smarter.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <motion.div
              whileHover={{ 
                scale: 1.05,
                backgroundColor: '#881D1D',
                color: '#ffffff'
              }}
              whileTap={{ scale: 0.95 }}
              transition={{
                type: "spring",
                stiffness: 400,
                damping: 25,
              }}
              className="bg-white px-8 py-3 rounded-full font-medium text-base cursor-pointer"
              style={{ 
                color: '#881D1D',
                backgroundColor: 'white'
              }}
            >
              <Link
                to="/contact"
                className="block w-full h-full"
                style={{ color: 'inherit' }}
              >
                Start your project
              </Link>
            </motion.div>
            
            <motion.div
              whileHover={{ 
                scale: 1.05,
                backgroundColor: '#0B1D51',
                color: '#ffffff'
              }}
              whileTap={{ scale: 0.95 }}
              transition={{
                type: "spring",
                stiffness: 400,
                damping: 25,
              }}
              className="bg-white px-8 py-3 rounded-full font-medium text-base cursor-pointer"
              style={{ 
                color: '#0B1D51',
                backgroundColor: 'white'
              }}
            >
              <Link
                to="/portfolio"
                className="block w-full h-full"
                style={{ color: 'inherit' }}
              >
                Explore our works
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
