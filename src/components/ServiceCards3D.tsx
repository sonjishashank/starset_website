import { useState, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Code, Palette, Smartphone, Settings, Cloud, Shield, Wifi, BarChart3, Lightbulb, X } from "lucide-react";
import { Link } from "react-router-dom";

const SERVICES = [
  {
    id: 1,
    title: "Custom Software Solutions",
    description:
      "We design and develop tailor-made software systems built around your unique workflows, performance requirements, and long-term scalability goals. Every solution is engineered for reliability, efficiency, and future growth.",
    fullDescription: "Our custom software solutions are built from the ground up to match your exact business requirements. We analyze your workflows, identify bottlenecks, and create scalable systems that grow with your organization. From enterprise applications to specialized tools, we deliver solutions that are maintainable, secure, and future-proof.",
    icon: Code,
    accent: "#3b82f6", // Bright blue
    bg: "linear-gradient(135deg, #0f1b35 0%, #0a1220 100%)",
  },
  {
    id: 2,
    title: "Web & UI/UX Design",
    description:
      "We create clean, intuitive, and responsive websites and interfaces that balance visual clarity with usability. Our design approach focuses on branding, accessibility, and seamless user experience across devices.",
    fullDescription: "Our design philosophy centers on creating experiences that users love. We combine aesthetic excellence with functional design, ensuring every interaction is intuitive and every interface is accessible. From wireframes to high-fidelity prototypes, we craft digital experiences that drive engagement and conversion.",
    icon: Palette,
    accent: "#a855f7", // Vibrant purple
    bg: "linear-gradient(135deg, #1a0f35 0%, #120a24 100%)",
  },
  {
    id: 3,
    title: "Cross-Platform App Development",
    description:
      "We build high-performance mobile applications for Android and iOS using modern cross-platform technologies, ensuring faster development, consistent user experience, and optimized performance.",
    fullDescription: "Using cutting-edge frameworks like React Native and Flutter, we develop mobile applications that work seamlessly across platforms. Our apps deliver native-like performance while maintaining a single codebase, reducing development time and costs without compromising on quality or user experience.",
    icon: Smartphone,
    accent: "#10b981", // Emerald green
    bg: "linear-gradient(135deg, #0a2018 0%, #071510 100%)",
  },
  {
    id: 4,
    title: "System Integration & Migration",
    description:
      "We seamlessly integrate new systems with existing infrastructure, securely migrate data, and modernize legacy platforms while ensuring minimal downtime and uninterrupted operations.",
    fullDescription: "We specialize in connecting disparate systems and migrating legacy applications to modern platforms. Our integration strategies ensure data consistency, maintain business continuity, and minimize operational disruption. We handle everything from API development to complete system overhauls.",
    icon: Settings,
    accent: "#f97316", // Bright orange
    bg: "linear-gradient(135deg, #2a1000 0%, #1a0a00 100%)",
  },
  {
    id: 5,
    title: "Cloud Infrastructure",
    description:
      "We architect and manage scalable cloud environments on AWS, GCP, and Azure — optimizing for cost, speed, and resilience with automated deployments and real-time monitoring.",
    fullDescription: "Our cloud solutions leverage the power of AWS, Google Cloud, and Azure to create infrastructure that scales automatically with your needs. We implement DevOps best practices, containerization, and infrastructure-as-code to ensure your systems are reliable, secure, and cost-effective.",
    icon: Cloud,
    accent: "#06b6d4", // Cyan
    bg: "linear-gradient(135deg, #00172a 0%, #000f1a 100%)",
  },
  {
    id: 6,
    title: "Cybersecurity Solutions",
    description:
      "We protect your digital assets with comprehensive security audits, penetration testing, and compliance frameworks tailored to your industry and regulatory environment.",
    fullDescription: "Security is at the core of everything we build. We conduct thorough security assessments, implement industry-standard encryption, and ensure compliance with regulations like GDPR, HIPAA, and SOC 2. Our proactive approach identifies vulnerabilities before they become threats.",
    icon: Shield,
    accent: "#eab308", // Golden yellow
    bg: "linear-gradient(135deg, #1a1500 0%, #0f0d00 100%)",
  },
  {
    id: 7,
    title: "IoT & Embedded Systems",
    description:
      "We design and implement smart automation systems using IoT devices, wireless communication, and real-time monitoring to enable connected environments and intelligent control.",
    fullDescription: "From smart homes to industrial automation, we develop IoT solutions that connect the physical and digital worlds. Our embedded systems expertise spans sensor integration, edge computing, and real-time data processing, enabling intelligent automation and monitoring.",
    icon: Wifi,
    accent: "#14b8a6", // Teal
    bg: "linear-gradient(135deg, #001a1a 0%, #000f0f 100%)",
  },
  {
    id: 8,
    title: "Data Analytics & AI",
    description:
      "We build robust data pipelines, warehouses, and dashboards that transform raw data into clear business intelligence — empowering faster, more confident decisions.",
    fullDescription: "Turn your data into actionable insights with our analytics and AI solutions. We build data pipelines, create predictive models, and develop intelligent systems that learn from your data. From business intelligence dashboards to machine learning applications, we help you make data-driven decisions.",
    icon: BarChart3,
    accent: "#ef4444", // Bright red
    bg: "linear-gradient(135deg, #2a0a0a 0%, #1a0505 100%)",
  },
  {
    id: 9,
    title: "Digital Transformation & Consulting",
    description:
      "We assess existing systems, identify inefficiencies, and design strategic technology roadmaps that modernize operations and drive measurable growth.",
    fullDescription: "Our consulting approach combines technical expertise with business insight. We evaluate your current infrastructure, processes, and scalability challenges to create transformation strategies that align technology with long-term objectives. From modernization planning to execution oversight, we guide your digital evolution.",
    icon: Lightbulb,
    accent: "#f59e0b", // Amber
    bg: "linear-gradient(135deg, #1a1000 0%, #0f0800 100%)",
  },
];

const CARD_W = 280;
const CARD_H = 360;
const STEP_X = 60;

export default function ServiceCards3D() {
  const [order, setOrder] = useState(SERVICES.map((_, i) => i));
  const [animating, setAnimating] = useState(false);
  const [hoveredPos, setHoveredPos] = useState<number | null>(null);
  const [selectedService, setSelectedService] = useState<typeof SERVICES[0] | null>(null);

  const cycleForward = useCallback(() => {
    if (animating) return;
    setAnimating(true);
    setOrder((prev) => {
      const next = [...prev];
      const front = next.pop()!;
      next.unshift(front);
      return next;
    });
    setTimeout(() => setAnimating(false), 600);
  }, [animating]);

  const cycleBack = useCallback(() => {
    if (animating) return;
    setAnimating(true);
    setOrder((prev) => {
      const next = [...prev];
      const back = next.shift()!;
      next.push(back);
      return next;
    });
    setTimeout(() => setAnimating(false), 600);
  }, [animating]);

  const total = order.length;
  const centerPos = Math.floor(total / 2);
  const frontServiceIndex = order[centerPos];

  return (
    <>
      <section
        className="relative py-24 lg:py-32 px-6 overflow-visible"
        style={{
          visibility: selectedService ? 'hidden' : 'visible',
        }}
      >
        <div className="max-w-7xl mx-auto flex flex-col items-center">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-8 max-w-3xl"
          >
            <h2 className="font-merriweather text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
              Our Services
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed font-poppins">
              We deliver end-to-end technology solutions tailored to your requirements — combining
              engineering precision, modern design, and long-term reliability.
            </p>
          </motion.div>

          {/* 3D Stage with side arrows */}
          <div className="relative w-full max-w-7xl flex items-center justify-center gap-8">
            {/* Left Arrow */}
            <button
              onClick={cycleBack}
              disabled={animating}
              className="w-14 h-14 rounded-full bg-white/10 border-2 border-white/20 text-white text-3xl flex items-center justify-center hover:bg-white/20 hover:border-white/40 transition-all disabled:opacity-50 flex-shrink-0 mt-20"
              style={{
                zIndex: 100,
              }}
              aria-label="Previous service"
            >
              ‹
            </button>

            {/* Cards Container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative w-full max-w-6xl h-[450px]"
              style={{
                marginTop: "160px",
                zIndex: 1,
              }}
            >
              {order.map((serviceIndex, stackPos) => {
                const service = SERVICES[serviceIndex];

                // Calculate position from center
                const centerPos = Math.floor(total / 2);
                const distanceFromCenter = stackPos - centerPos;

                // The center card is the one at centerPos
                const isFront = stackPos === centerPos;
                const isHovered = hoveredPos === stackPos;

                // Horizontal offset - more spacing
                const x = distanceFromCenter * 110;

                // Scale based on distance from center
                const scale = 1 - Math.abs(distanceFromCenter) * 0.08;

                // Rotation
                const rotateY = distanceFromCenter * -5;

                // Z-index: center card should be highest
                const zIndex = 50 - Math.abs(distanceFromCenter) * 5;

                // Brightness
                const brightness = 0.5 + (1 - Math.abs(distanceFromCenter) / (total / 2)) * 0.5;

                const hoverLift = isHovered && isFront ? -10 : 0;

                return (
                  <motion.div
                    key={serviceIndex}
                    onMouseEnter={() => isFront && setHoveredPos(stackPos)}
                    onMouseLeave={() => setHoveredPos(null)}
                    onClick={() => {
                      if (isFront) {
                        setSelectedService(service);
                      }
                    }}
                    style={{
                      position: "absolute",
                      width: CARD_W,
                      height: CARD_H,
                      left: "50%",
                      top: "50%",
                      marginLeft: -CARD_W / 2,
                      marginTop: -CARD_H / 2,
                      pointerEvents: isFront ? "auto" : "none",
                    }}
                    animate={{
                      x: x,
                      y: hoverLift,
                      scale: scale,
                      rotateY: rotateY,
                      zIndex: zIndex,
                    }}
                    transition={{
                      type: "spring",
                      stiffness: 200,
                      damping: 35,
                      mass: 1.2,
                    }}
                    className={isFront ? "cursor-pointer" : "cursor-default"}
                  >
                    <div
                      style={{
                        width: "100%",
                        height: "100%",
                        borderRadius: 20,
                        background: service.bg,
                        border: `2px solid ${isFront ? service.accent + "88" : "#ffffff18"}`,
                        boxShadow: isFront
                          ? `0 30px 80px rgba(0,0,0,0.6), 0 0 0 1px ${service.accent}40`
                          : `0 15px 40px rgba(0,0,0,0.4)`,
                        padding: 28,
                        filter: `brightness(${brightness})`,
                        overflow: "hidden",
                        position: "relative",
                      }}
                      className="flex flex-col gap-3 select-none"
                    >
                      {/* Accent top line */}
                      <div
                        style={{
                          position: "absolute",
                          top: 0,
                          left: 24,
                          right: 24,
                          height: 3,
                          borderRadius: "0 0 3px 3px",
                          background: `linear-gradient(90deg, transparent, ${service.accent}, transparent)`,
                          opacity: isFront ? 1 : 0.3,
                        }}
                      />

                      {/* Corner glow */}
                      <div
                        style={{
                          position: "absolute",
                          top: -40,
                          right: -40,
                          width: 160,
                          height: 160,
                          borderRadius: "50%",
                          background: `radial-gradient(circle, ${service.accent}20 0%, transparent 70%)`,
                          pointerEvents: "none",
                        }}
                      />

                      {/* Icon */}
                      <div
                        style={{
                          width: 56,
                          height: 56,
                          borderRadius: 16,
                          background: `${service.accent}22`,
                          border: `2px solid ${service.accent}40`,
                        }}
                        className="flex items-center justify-center flex-shrink-0"
                      >
                        <service.icon className="w-7 h-7" style={{ color: service.accent }} />
                      </div>

                      {/* Title */}
                      <h3 className="text-xl font-bold text-white leading-tight font-merriweather mt-2">
                        {service.title}
                      </h3>

                      {/* Description */}
                      <p className="text-sm text-gray-300 leading-relaxed flex-grow font-poppins line-clamp-5">
                        {service.description}
                      </p>

                      {/* CTA */}
                      {isFront && (
                        <div
                          className="flex items-center gap-2 text-sm font-semibold mt-2"
                          style={{ color: service.accent }}
                        >
                          Click to learn more <span>→</span>
                        </div>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>

            {/* Right Arrow */}
            <button
              onClick={cycleForward}
              disabled={animating}
              className="w-14 h-14 rounded-full bg-white/10 border-2 border-white/20 text-white text-3xl flex items-center justify-center hover:bg-white/20 hover:border-white/40 transition-all disabled:opacity-50 flex-shrink-0 mt-20"
              style={{
                zIndex: 100,
              }}
              aria-label="Next service"
            >
              ›
            </button>
          </div>

          {/* Controls - Dots only */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex items-center gap-4 mt-12 relative justify-center"
            style={{
              zIndex: 100,
            }}
          >
            {/* <div className="flex gap-2 items-center">
              {SERVICES.map((s, i) => {
                const isActive = frontServiceIndex === i;
                return (
                  <button
                    key={s.id}
                    onClick={() => {
                      if (animating || isActive) return;
                      // Simply cycle forward or backward one step at a time
                      const currentPos = order.indexOf(i);
                      const targetPos = centerPos;

                      if (currentPos < targetPos) {
                        cycleForward();
                      } else if (currentPos > targetPos) {
                        cycleBack();
                      }
                    }}
                    style={{
                      width: isActive ? 32 : 8,
                      height: 8,
                      borderRadius: 4,
                      background: isActive ? SERVICES[frontServiceIndex].accent : "#2a2d35",
                      cursor: "pointer",
                      transition: "all 0.4s cubic-bezier(0.34,1.2,0.64,1)",
                    }}
                    aria-label={`Go to ${s.title}`}
                  />
                );
              })}
            </div> */}
          </motion.div>

          {/* <p
            className="mt-5 text-muted-foreground text-xs uppercase tracking-widest font-poppins relative"
            style={{
              zIndex: 100,
            }}
          >
            {SERVICES[frontServiceIndex].title}
          </p> */}
        </div>
      </section>

      {/* Modal */}
      <AnimatePresence>
        {selectedService && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedService(null)}
              className="fixed inset-0 bg-black/90 backdrop-blur-md z-[10000]"
            />

            {/* Modal Content */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[10001] flex items-center justify-center p-4 md:p-6 pt-20 md:pt-24 pointer-events-none overflow-y-auto"
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.9, opacity: 0, y: 20 }}
                transition={{ type: "spring", damping: 25, stiffness: 300 }}
                onClick={(e) => e.stopPropagation()}
                style={{
                  background: selectedService.bg,
                  border: `2px solid ${selectedService.accent}88`,
                  boxShadow: `0 40px 120px rgba(0,0,0,0.8), 0 0 0 1px ${selectedService.accent}40`,
                }}
                className="relative max-w-2xl w-full rounded-2xl md:rounded-3xl p-6 md:p-10 overflow-hidden pointer-events-auto my-auto"
              >
                {/* Close button */}
                <button
                  onClick={() => setSelectedService(null)}
                  className="absolute top-6 right-6 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
                  aria-label="Close"
                >
                  <X className="w-5 h-5 text-white" />
                </button>

                {/* Corner glow */}
                <div
                  style={{
                    position: "absolute",
                    top: -60,
                    right: -60,
                    width: 240,
                    height: 240,
                    borderRadius: "50%",
                    background: `radial-gradient(circle, ${selectedService.accent}25 0%, transparent 70%)`,
                    pointerEvents: "none",
                  }}
                />

                {/* Icon */}
                <div
                  style={{
                    width: 72,
                    height: 72,
                    borderRadius: 20,
                    background: `${selectedService.accent}22`,
                    border: `2px solid ${selectedService.accent}40`,
                  }}
                  className="flex items-center justify-center mb-6"
                >
                  <selectedService.icon className="w-9 h-9" style={{ color: selectedService.accent }} />
                </div>

                {/* Title */}
                <h2 className="text-3xl font-bold text-white mb-4 font-merriweather">
                  {selectedService.title}
                </h2>

                {/* Description */}
                <p className="text-gray-300 text-base leading-relaxed mb-4 font-poppins">
                  {selectedService.description}
                </p>

                {/* Full Description */}
                <p className="text-gray-400 text-sm leading-relaxed font-poppins">
                  {selectedService.fullDescription}
                </p>

                {/* CTA Button */}
                <Link to="/contact">
                  <button
                    style={{
                      background: selectedService.accent,
                      boxShadow: `0 10px 30px ${selectedService.accent}40`,
                    }}
                    className="mt-8 px-8 py-3 rounded-full text-white font-semibold hover:opacity-90 transition-opacity w-full sm:w-auto"
                  >
                    Get Started
                  </button>
                </Link>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
