import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { Code, Palette, Smartphone, Settings, BarChart3, ShoppingCart, Wifi, Shield, Lock, Brain, Search, GraduationCap } from "lucide-react";

const services = [
  {
    id: 0,
    title: "Custom Software Solutions",
    description: "We design and develop tailor-made software systems built around your unique workflows, performance requirements, and long-term scalability goals. Every solution is engineered for reliability, efficiency, and future growth.",
    icon: Code,
    color: "#3b82f6",
  },
  {
    id: 1,
    title: "Web & UI/UX Design",
    description: "We create clean, intuitive, and responsive websites and interfaces that balance visual clarity with usability. Our design approach focuses on branding, accessibility, and seamless user experience across devices.",
    icon: Palette,
    color: "#ec4899",
  },
  {
    id: 2,
    title: "Cross-Platform App Development",
    description: "We build high-performance mobile applications for Android and iOS using modern cross-platform technologies, ensuring faster development, consistent user experience, and optimized performance.",
    icon: Smartphone,
    color: "#10b981",
  },
  {
    id: 3,
    title: "System Integration & Migration",
    description: "We seamlessly integrate new systems with existing infrastructure, securely migrate data, and modernize legacy platforms while ensuring minimal downtime and uninterrupted operations.",
    icon: Settings,
    color: "#f97316",
  },
  {
    id: 4,
    title: "Internal Business Systems",
    description: "We develop custom internal tools such as dashboards, management platforms, and workflow automation systems that improve efficiency, visibility, and decision-making across teams.",
    icon: BarChart3,
    color: "#06b6d4",
  },
  {
    id: 5,
    title: "E-Commerce Solutions",
    description: "We deliver scalable and secure e-commerce platforms designed for performance, smooth user journeys, and integrated payment systems — built to grow with your business.",
    icon: ShoppingCart,
    color: "#8b5cf6",
  },
  {
    id: 6,
    title: "IoT & Wireless Automation",
    description: "We design and implement smart automation systems using IoT devices, wireless communication, and real-time monitoring to enable connected environments and intelligent control.",
    icon: Wifi,
    color: "#14b8a6",
  },
  {
    id: 7,
    title: "Security & Surveillance Systems",
    description: "We provide integrated digital and physical security solutions, including surveillance systems, monitoring infrastructure, and access control for enhanced safety and control.",
    icon: Shield,
    color: "#ef4444",
  },
  {
    id: 8,
    title: "Blockchain & Software Security",
    description: "We build secure system architectures using blockchain technologies and software security best practices to protect data integrity, privacy, and critical infrastructure.",
    icon: Lock,
    color: "#6366f1",
  },
  {
    id: 9,
    title: "AI & Intelligent Automation",
    description: "We develop intelligent systems powered by analytics and automation to streamline processes, enhance decision-making, and unlock operational efficiency.",
    icon: Brain,
    color: "#a855f7",
  },
  {
    id: 10,
    title: "SEO & Digital Presence",
    description: "We optimize websites and digital platforms through SEO strategies, performance enhancements, and analytics-driven insights to improve visibility and online reach.",
    icon: Search,
    color: "#eab308",
  },
  {
    id: 11,
    title: "Training & Innovation Programs",
    description: "We offer hands-on training and mentorship programs for individuals passionate about technology, innovation, and building real-world solutions with practical impact.",
    icon: GraduationCap,
    color: "#059669",
  },
];

const WhatWeDoSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  // Auto-rotate carousel every 3 seconds (one card at a time)
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => prev + 1);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative py-24 lg:py-32 px-6 lg:px-12 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="pl-4 lg:pl-8"
          >
            <h2 className="font-merriweather text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-foreground mb-6 md:mb-8 text-center lg:text-left">
              What Do We Do?
            </h2>
            <p className="text-muted-foreground text-base md:text-lg lg:text-xl leading-relaxed text-center lg:text-left font-poppins mb-6 md:mb-8 px-4 lg:px-0">
              From cybersecurity to cloud computing, we offer a full spectrum of IT services tailored to your needs
            </p>

            {/* Progress Indicators */}
            <div className="flex items-center justify-center lg:justify-start gap-2">
              {Array.from({ length: services.length }).map((_, index) => (
                <div
                  key={index}
                  className={`h-1 rounded-full transition-all duration-500 ${index === currentIndex % services.length
                    ? "bg-primary w-8"
                    : "bg-muted-foreground/30 w-2"
                    }`}
                />
              ))}
            </div>
          </motion.div>

          {/* Right - Auto-Rotating Service Cards */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
            style={{
              height: '480px',
              overflow: 'hidden',
              padding: '20px 0'
            }}
          >
            {/* Gradient Mask Overlays - positioned to not cover the visible cards */}
            <div className="absolute top-0 left-0 right-0 h-5 bg-gradient-to-b from-background via-background/80 to-transparent z-10 pointer-events-none" />
            <div className="absolute bottom-0 left-0 right-0 h-5 bg-gradient-to-t from-background via-background/80 to-transparent z-10 pointer-events-none" />

            {/* Carousel Container with padding */}
            <motion.div
              className="flex flex-col space-y-4"
              style={{ paddingTop: '10px' }}
              animate={{
                y: -(currentIndex % services.length) * 160, // Move up by card height + gap (140px + 20px gap)
              }}
              transition={{
                duration: 0.8,
                ease: "easeInOut"
              }}
              onAnimationComplete={() => {
                // Reset position seamlessly when we've scrolled through one full set
                if (currentIndex >= services.length) {
                  setCurrentIndex(0);
                }
              }}
            >
              {/* Render services twice for seamless infinite loop */}
              {[...services, ...services].map((service, index) => (
                <motion.div
                  key={`${service.id}-${Math.floor(index / services.length)}`}
                  className="group relative flex-shrink-0 cursor-pointer"
                  style={{ height: '140px' }}
                  onMouseEnter={() => setHoveredCard(service.id)}
                  onMouseLeave={() => setHoveredCard(null)}
                >
                  {/* Card with colored border only */}
                  <div
                    className="relative h-full rounded-2xl transition-all duration-500"
                    style={{
                      border: `2px solid ${service.color}`,
                      boxShadow: hoveredCard === service.id
                        ? `0 20px 60px -15px ${service.color}66`
                        : 'none',
                      filter: hoveredCard === service.id ? 'brightness(1.2)' : 'brightness(1)',
                      background: 'transparent',
                    }}
                  >
                    {/* Animated shine effect on hover */}
                    <div className="absolute inset-0 rounded-2xl overflow-hidden">
                      <div
                        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700"
                        style={{
                          background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent)',
                          transform: hoveredCard === service.id ? 'translateX(100%)' : 'translateX(-100%)',
                          transition: 'transform 0.7s ease-in-out'
                        }}
                      />
                    </div>

                    {/* Inner card content with transparent background */}
                    <div className="relative rounded-2xl p-4 h-full flex flex-col overflow-hidden" style={{ background: 'transparent' }}>
                      {/* Floating particles effect */}
                      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-primary/5 to-transparent rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                      {/* Icon and Title Row */}
                      <div className="flex items-start gap-3 mb-2 relative z-10">
                        <motion.div
                          className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 shadow-lg"
                          style={{
                            background: service.color,
                          }}
                          whileHover={{
                            rotate: [0, -10, 10, -10, 0],
                            scale: 1.15,
                            transition: { duration: 0.5 }
                          }}
                        >
                          <service.icon className="w-5 h-5 text-white drop-shadow-lg" />
                        </motion.div>

                        <div className="flex-1 min-w-0">
                          <h3 className="font-merriweather text-base font-semibold text-white group-hover:text-primary transition-colors duration-300 leading-tight">
                            {service.title}
                          </h3>
                        </div>
                      </div>

                      {/* Description with smooth reveal */}
                      <p className={`text-gray-300 text-xs leading-relaxed transition-all duration-300 flex-1 relative z-10 ${hoveredCard === service.id ? "line-clamp-none opacity-100" : "line-clamp-4 opacity-90"
                        }`}>
                        {service.description}
                      </p>

                      {/* Bottom gradient glow */}
                      <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-primary/10 via-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                      {/* Subtle border highlight on hover */}
                      <div className="absolute inset-0 rounded-2xl ring-1 ring-white/0 group-hover:ring-white/10 transition-all duration-300" />
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default WhatWeDoSection;
