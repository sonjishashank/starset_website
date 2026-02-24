import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const footerLinks = [
  { name: "About", path: "/about" },
  { name: "Services", path: "/services" },
  { name: "Career", path: "/career" },
  { name: "Contact", path: "/contact" },
];

const Footer = () => {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="relative py-16 lg:py-20 px-6 lg:px-12"
    >
      <div className="max-w-7xl mx-auto text-center">
        {/* Logo and Company Name */}
        <Link to="/" className="inline-flex flex-col sm:flex-row items-center mb-8 group">
          <img
            src="/starset-white-logo.png"
            alt="Starset Logo"
            className="w-24 h-24 sm:w-28 sm:h-28 lg:w-32 lg:h-32 object-contain transition-transform duration-300 group-hover:scale-110"
          />
          <span 
            className="text-foreground font-bold font-merriweather text-center sm:text-left text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl mt-4 sm:mt-0 sm:-ml-2"
          >
            Starset Solutions
          </span>
        </Link>

        {/* Navigation Links */}
        <nav className="flex flex-wrap justify-center gap-4 sm:gap-6 md:gap-8 mb-8">
          {footerLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className="text-foreground/80 hover:text-foreground font-medium transition-colors duration-200 font-poppins"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Copyright */}
        <p className="text-foreground/60 text-sm font-poppins">
          © {new Date().getFullYear()} Starset Solutions. All rights reserved.
        </p>
      </div>
    </motion.footer>
  );
};

export default Footer;
