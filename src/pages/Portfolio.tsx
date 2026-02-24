import ParticleBackground from "@/components/ParticleBackground";
import DiagonalGridBackground from "@/components/DiagonalGridBackground";
import ShootingStarsBackground from "@/components/ShootingStarsBackground";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CTASection from "@/components/CTASection";
import { motion } from "framer-motion";
import { useState } from "react";

const projects = [
  {
    title: "CampusChain — School Management System",
    description: "A scalable academic and administrative platform built to centralize school operations, communication, and academic performance management.",
    details: "Developed using modern web technologies with structured role-based access, real-time data updates, and reporting tools designed to improve operational efficiency for educational institutions.",
    category: "web development",
    accent: "#6366f1",
  },
  {
    title: "Vehicle Handover System",
    description: "A structured digital workflow platform designed to streamline vehicle handover, documentation, and internal accountability processes.",
    details: "Built with secure digital records, automated notifications, and complete audit tracking to reduce manual errors and improve transparency in fleet and asset management workflows.",
    category: "cloud solutions",
    accent: "#34d399",
  },
  {
    title: "Velemegna Eye Hospital — Official Website",
    description: "A professionally developed healthcare website focused on improving patient communication, service visibility, and digital credibility.",
    details: "Designed as a responsive medical platform featuring structured service pages, appointment information, and optimized performance to enhance accessibility and outreach.",
    category: "web development",
    accent: "#a78bfa",
  },
  {
    title: "S. Salins College of Optometry — Website",
    description: "An institutional academic platform built to support admissions, academic communication, and digital presence for an optometry college.",
    details: "Structured to present academic programs, institutional information, and student resources with a clean interface and optimized navigation experience.",
    category: "web development",
    accent: "#60a5fa",
  },
  {
    title: "Social-Sphere — Digital Media Platform",
    description: "A modern website developed for a social media marketing and digital campaign agency focused on branding and content strategy.",
    details: "Engineered to showcase marketing services, campaign capabilities, podcast initiatives, and digital media management with scalable content architecture.",
    category: "web development",
    accent: "#f87171",
  },
  {
    title: "Enterprise Software Implementations",
    description: "Custom-built software systems developed to address complex business workflows, operational efficiency, and scalability needs.",
    details: "Delivered secure, high-performance applications with tailored features, structured integrations, and optimized backend architecture for enterprise use cases.",
    category: "cloud solutions",
    accent: "#fb923c",
  },
  {
    title: "Legacy System Modernization",
    description: "Strategic integration and migration projects enabling organizations to transition from outdated systems to modern platforms.",
    details: "Executed structured data migration, compatibility validation, and API integrations to ensure continuity, data integrity, and minimal operational disruption.",
    category: "data analytics",
    accent: "#facc15",
  },
  {
    title: "IoT & Smart Automation Systems",
    description: "Connected automation solutions integrating hardware devices, wireless communication, and real-time monitoring environments.",
    details: "Implemented sensor-driven architectures with cloud connectivity and remote control capabilities to enable intelligent automation across environments.",
    category: "cloud solutions",
    accent: "#14b8a6",
  },
];

const Portfolio = () => {
  const [flippedCard, setFlippedCard] = useState<number | null>(null);
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  const handleCardClick = (index: number) => {
    setFlippedCard(flippedCard === index ? null : index);
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-background">
      <ParticleBackground />
      <div className="relative z-10">
        <Header />
        <main>
          {/* Hero Section with Diagonal Grid */}
          <section className="relative min-h-[60vh] flex items-center justify-center px-6 lg:px-12 pt-24 overflow-hidden">
            <DiagonalGridBackground />
            <div className="relative z-10 max-w-4xl mx-auto text-center pointer-events-none">
              <motion.h1
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="font-merriweather text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6 pointer-events-none"
              >
                Portfolio
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="text-white/80 text-lg md:text-xl lg:text-2xl max-w-3xl mx-auto leading-relaxed pointer-events-none"
              >
                Showcasing our innovative solutions for complex challenges across industries and technologies
              </motion.p>
            </div>
          </section>

          {/* Our Projects Section */}
          <section id="our-projects" className="relative py-16 lg:py-24 px-6 lg:px-12">
            <div className="max-w-6xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
                className="text-center mb-12"
              >
                <h2 className="font-merriweather text-4xl md:text-5xl font-bold text-white mb-4">
                  Our Projects
                </h2>
                <p className="text-white/70 text-base md:text-lg max-w-3xl mx-auto">
                  A snapshot of systems, platforms, and digital solutions we've designed and built to solve real-world problems.
                </p>
              </motion.div>

              {/* Filter Tabs - REMOVED FOR FIXED LAYOUT */}
              {/* Showing all 8 projects in 2 rows of 4 */}

              {/* Projects Grid - Responsive: 1 col mobile, 2 cols tablet, 4 cols desktop */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                {projects.map((project, index) => {
                  const isFlipped = flippedCard === index;

                  return (
                    <motion.div
                      key={project.title}
                      initial={{ opacity: 0, y: 40 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-50px" }}
                      transition={{ duration: 0.5, delay: index * 0.08 }}
                      onClick={() => handleCardClick(index)}
                      onMouseEnter={() => setHoveredCard(index)}
                      onMouseLeave={() => setHoveredCard(null)}
                      className="cursor-pointer w-full"
                      style={{
                        minHeight: '280px',
                        perspective: '1000px',
                      }}
                    >
                      {/* Flip Container */}
                      <div
                        style={{
                          position: 'relative',
                          width: '100%',
                          height: '100%',
                          minHeight: '280px',
                          transformStyle: 'preserve-3d',
                          transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
                          transition: 'transform 0.6s',
                        }}
                      >
                        {/* Front Side */}
                        <div
                          style={{
                            position: 'absolute',
                            width: '100%',
                            height: '100%',
                            backfaceVisibility: 'hidden',
                          }}
                        >
                          {/* Rotating border glow */}
                          <div
                            style={{
                              position: 'relative',
                              width: '100%',
                              height: '100%',
                              borderRadius: '12px',
                            }}
                          >
                            {/* Animated border layer */}
                            {hoveredCard === index && (
                              <>
                                <style>
                                  {`
                                    @keyframes spin {
                                      from {
                                        transform: rotate(0deg);
                                      }
                                      to {
                                        transform: rotate(360deg);
                                      }
                                    }
                                    
                                    .border-glow-${index} {
                                      animation: spin 2.5s linear infinite;
                                    }
                                  `}
                                </style>
                                <div
                                  className={`border-glow-${index}`}
                                  style={{
                                    position: 'absolute',
                                    inset: '-2px',
                                    background: `conic-gradient(from 0deg, transparent 0%, transparent 88%, ${project.accent} 92%, ${project.accent} 96%, transparent 100%)`,
                                    borderRadius: '14px',
                                    opacity: 1,
                                    transition: 'opacity 0.5s ease-in-out',
                                    zIndex: 0,
                                    maskImage: 'linear-gradient(black, black)',
                                    WebkitMaskImage: 'linear-gradient(black, black)',
                                  }}
                                />
                              </>
                            )}

                            <div
                              className="bg-black rounded-xl p-6 h-full flex flex-col shadow-md hover:shadow-2xl transition-all duration-300 border border-white/10 hover:border-white/20 relative overflow-visible"
                              style={{
                                transition: 'all 0.3s ease-in-out',
                                zIndex: 1,
                              }}
                            >
                              {/* Accent bar */}
                              <div
                                style={{
                                  width: '70px',
                                  height: '6px',
                                  borderRadius: '3px',
                                  background: project.accent,
                                  marginBottom: '16px',
                                  flexShrink: 0,
                                }}
                              />

                              {/* Title */}
                              <h3 className="text-lg font-bold text-white leading-tight mb-3 font-merriweather">
                                {project.title}
                              </h3>

                              {/* Description */}
                              <p className="text-sm text-gray-300 leading-relaxed flex-grow font-poppins">
                                {project.description}
                              </p>

                              {/* Click hint */}
                              <div className="mt-4 text-xs text-gray-400 font-poppins flex items-center gap-1">
                                <span>Click for details</span>
                                <span>→</span>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Back Side */}
                        <div
                          style={{
                            position: 'absolute',
                            width: '100%',
                            height: '100%',
                            backfaceVisibility: 'hidden',
                            transform: 'rotateY(180deg)',
                          }}
                        >
                          <div
                            className="rounded-xl p-6 h-full flex flex-col shadow-md border"
                            style={{
                              background: project.accent,
                              borderColor: project.accent,
                            }}
                          >
                            {/* Title */}
                            <h3 className="text-lg font-bold text-white leading-tight mb-4 font-merriweather">
                              {project.title}
                            </h3>

                            {/* Details */}
                            <p className="text-sm text-white/90 leading-relaxed flex-grow font-poppins">
                              {project.details}
                            </p>

                            {/* Click hint */}
                            <div className="mt-4 text-xs text-white/70 font-poppins flex items-center gap-1">
                              <span>Click to flip back</span>
                              <span>←</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              {/* Bottom Note */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="text-center text-muted-foreground text-sm font-poppins italic"
              >
                More projects will be added as development and deployment progress.
              </motion.p>
            </div>
          </section>

          {/* CTA Section with Shooting Stars */}
          <section className="relative overflow-hidden">
            <div className="absolute inset-0 w-full h-full z-0 pointer-events-none">
              <ShootingStarsBackground
                starCount={6}
                speed={1}
                className="w-full h-full"
              />
            </div>
            <div className="relative z-10">
              <CTASection />
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default Portfolio;
