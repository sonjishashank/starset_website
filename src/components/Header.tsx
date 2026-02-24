import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import StarsetLogo from "./StarsetLogo";
import GooeyButton from "./GooeyButton";

const navLinks = [
  { name: "HOME", path: "/" },
  { name: "SERVICES", path: "/services" },
  { name: "ABOUT", path: "/about" },
  { name: "PORTFOLIO", path: "/portfolio" },
  { name: "CAREER", path: "/career" },
  { name: "CONTACT", path: "/contact" },
];

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const location = useLocation();

  const handleMouseEnter = (index: number) => {
    setHoveredIndex(index);
  };

  const handleMouseLeave = () => {
    setHoveredIndex(null);
  };

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="fixed top-0 left-0 right-0 z-50 bg-white h-20 shadow-sm border-b border-gray-200"
      >
        <nav className="w-full h-full px-6 lg:px-8 flex items-center justify-center relative">
          {/* Logo - Centered on mobile, left on desktop */}
          <div className="flex-shrink-0 flex items-center h-full lg:absolute lg:left-6 xl:left-8">
            <Link to="/" className="flex items-center group mt-1">
              <StarsetLogo
                width={240}
                height={108}
                className="transition-transform duration-300 group-hover:scale-105"
              />
            </Link>
          </div>

          {/* Desktop Navigation - Centered */}
          <div className="flex-1 flex justify-center hidden lg:flex">
            <div
              className="hidden lg:flex items-center space-x-1 relative"
              onMouseLeave={handleMouseLeave}
            >
              {navLinks.map((link, index) => (
                <div
                  key={link.name}
                  className="relative"
                  onMouseEnter={() => handleMouseEnter(index)}
                >
                  {/* Individual pill for each item */}
                  <motion.div
                    className="absolute inset-0 rounded-full"
                    style={{ backgroundColor: "#881D1D" }}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{
                      opacity: hoveredIndex === index ? 1 : 0,
                      scale: hoveredIndex === index ? 1 : 0.8,
                    }}
                    transition={{
                      type: "spring",
                      stiffness: 400,
                      damping: 30,
                    }}
                  />
                  <Link
                    to={link.path}
                    className={`relative z-10 px-6 py-2 text-sm font-medium transition-colors duration-200 rounded-full whitespace-nowrap block ${hoveredIndex === index
                      ? "text-white"
                      : "text-gray-700 hover:text-gray-900"
                      }`}
                  >
                    {link.name}
                  </Link>
                </div>
              ))}
            </div>
          </div>

          {/* CTA Button - Far Right (Desktop only) */}
          <div className="absolute right-6 lg:right-8 flex-shrink-0 items-center h-full hidden lg:flex">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="hidden lg:block"
            >
              <Link
                to="/contact"
                className="bg-black text-white rounded-full text-sm font-medium transition-all duration-300 hover:shadow-lg hover:shadow-black/20 flex items-center justify-center"
                style={{
                  width: "211px",
                  height: "40px"
                }}
              >
                GET STARTED
              </Link>
            </motion.div>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden absolute right-6 p-2 text-gray-700 transition-colors duration-300 hover:text-gray-900"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </nav>
      </motion.header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 lg:hidden"
          >
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/50 backdrop-blur-sm"
              onClick={() => setIsMenuOpen(false)}
            />

            {/* Mobile Menu */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="absolute right-0 top-20 bottom-0 w-80 bg-white border-l border-gray-200"
            >
              <div className="flex flex-col p-8 gap-2">
                {navLinks.map((link, index) => (
                  <motion.div
                    key={link.name}
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      delay: index * 0.1,
                      type: "spring",
                      stiffness: 400,
                      damping: 25
                    }}
                    className="relative"
                  >
                    <Link
                      to={link.path}
                      onClick={() => setIsMenuOpen(false)}
                      className={`block px-6 py-4 text-base font-medium transition-all duration-300 rounded-full ${location.pathname === link.path
                        ? "text-white bg-[#881D1D] scale-105"
                        : "text-gray-700 hover:text-gray-900 hover:bg-gray-100 hover:scale-105"
                        }`}
                      style={{
                        transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)"
                      }}
                    >
                      {link.name}
                    </Link>
                  </motion.div>
                ))}

                <motion.div
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    delay: navLinks.length * 0.1,
                    type: "spring",
                    stiffness: 400,
                    damping: 25
                  }}
                  className="mt-6"
                >
                  <Link
                    to="/contact"
                    onClick={() => setIsMenuOpen(false)}
                    className="block bg-black text-white px-6 py-4 rounded-full text-base font-medium text-center transition-all duration-300 hover:shadow-lg hover:shadow-black/20 hover:scale-105"
                  >
                    GET STARTED
                  </Link>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Spacer for fixed header */}
      <div className="h-20" />
    </>
  );
};

export default Header;