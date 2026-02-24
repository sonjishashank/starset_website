import { motion } from "framer-motion";
import { Layers, CheckCircle, Calendar, Link2 } from "lucide-react";
import { useState } from "react";

const features = [
  {
    icon: Layers,
    title: "End-to-End Development",
    description:
      "From initial concept and system design to development, deployment, and post-launch support — we manage the entire lifecycle so you get a cohesive, reliable solution without fragmentation.",
  },
  {
    icon: CheckCircle,
    title: "Future-ready System",
    description: "Built with scalable architecture and modern technologies that adapt to your growing business needs and future requirements.",
  },
  {
    icon: Calendar,
    title: "Design-Driven Approach",
    description: "User-centered design principles guide every decision, ensuring intuitive interfaces and exceptional user experiences.",
  },
  {
    icon: Link2,
    title: "Fast, Efficient Delivery",
    description: "Streamlined development processes and agile methodologies ensure rapid delivery without compromising quality.",
  },
];

const WhyStarsetSection = () => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section className="relative py-24 lg:py-32 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-merriweather text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-foreground mb-6">
            WHY STARSET?
          </h2>
          <p className="text-foreground text-base md:text-lg lg:text-xl max-w-3xl mx-auto font-poppins font-medium">
            Discover the advantages that make us the preferred partner for businesses
          </p>
        </motion.div>

        {/* Feature Cards Grid with Fluid Stack Effect */}
        {/* Mobile: Vertical stack, Desktop: Horizontal with hover expansion */}
        <div className="flex flex-col lg:flex-row gap-4 lg:h-80">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="relative overflow-hidden cursor-pointer group min-h-[200px] lg:min-h-0"
              style={{
                flex: hoveredIndex === index ? 2 : 1,
                transition: "flex 0.5s cubic-bezier(0.4, 0, 0.2, 1)",
              }}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {/* Background with consistent styling */}
              <div className="absolute inset-0 bg-white/5 backdrop-blur-sm rounded-3xl border border-white/10" />

              {/* Hover glow effect */}
              <div 
                className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  background: `radial-gradient(circle at center, ${index === 0 ? '#a78bfa' : index === 1 ? '#34d399' : index === 2 ? '#f472b6' : '#38bdf8'}15 0%, transparent 70%)`
                }}
              />

              {/* Floating Orb Effect */}
              <div 
                className="absolute top-4 right-4 w-16 h-16 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  background: `radial-gradient(circle, ${index === 0 ? '#a78bfa' : index === 1 ? '#34d399' : index === 2 ? '#f472b6' : '#38bdf8'}20 0%, transparent 70%)`
                }}
              />

              {/* Content Container */}
              <div className="relative z-10 p-6 lg:p-8 h-full flex flex-col">
                {/* Icon with Enhanced Styling - always left on mobile, centered/left on desktop */}
                <div 
                  className={`w-12 h-12 lg:w-14 lg:h-14 rounded-2xl flex items-center justify-center mb-4 transition-all duration-300 shadow-lg flex-shrink-0 border ${hoveredIndex === index ? "self-start" : "self-start lg:self-center"}`}
                  style={{
                    backgroundColor: `${index === 0 ? '#a78bfa' : index === 1 ? '#34d399' : index === 2 ? '#f472b6' : '#38bdf8'}15`,
                    borderColor: `${index === 0 ? '#a78bfa' : index === 1 ? '#34d399' : index === 2 ? '#f472b6' : '#38bdf8'}30`
                  }}
                >
                  <feature.icon 
                    className="w-6 h-6 lg:w-7 lg:h-7 transition-colors duration-300 flex-shrink-0"
                    style={{
                      color: index === 0 ? '#a78bfa' : index === 1 ? '#34d399' : index === 2 ? '#f472b6' : '#38bdf8'
                    }}
                  />
                </div>

                {/* Content - positioned lower */}
                <div className="flex-1 flex flex-col justify-start overflow-hidden">
                  {/* Title - Responsive sizing, always left on mobile */}
                  <div className="relative flex items-start mb-2">
                    <h3
                      className={`font-merriweather font-semibold text-foreground transition-all duration-300 ${hoveredIndex === index
                        ? "text-lg lg:text-xl text-left"
                        : "text-xl lg:text-2xl text-left lg:text-center"
                        }`}
                    >
                      {feature.title}
                    </h3>
                  </div>

                  {/* Description - Always visible on mobile, hover on desktop */}
                  <div
                    className={`overflow-hidden transition-all duration-300 ${
                      hoveredIndex === index 
                        ? "max-h-40 opacity-100" 
                        : "max-h-40 lg:max-h-0 opacity-100 lg:opacity-0"
                    }`}
                  >
                    <p className="text-muted-foreground text-sm lg:text-base leading-relaxed font-poppins">
                      {feature.description}
                    </p>
                  </div>
                </div>

                {/* Subtle Glow Effect - removed as we have it above */}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyStarsetSection;
