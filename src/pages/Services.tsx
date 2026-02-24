import InteractiveWaveBackground from "@/components/InteractiveWaveBackground";
import SparklesBackground from "@/components/SparklesBackground";
import ShootingStarsBackground from "@/components/ShootingStarsBackground";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CTASection from "@/components/CTASection";
import ServiceCards3D from "@/components/ServiceCards3D";
import { motion } from "framer-motion";

const Services = () => {
  return (
    <div className="relative min-h-screen bg-background overflow-hidden">
      <div className="relative z-10">
        <Header />
        <main>
          {/* Full-Screen Hero Section with Interactive Wave Background */}
          <section className="relative w-full h-screen flex items-center justify-center overflow-hidden">
            {/* Full-Screen Interactive Wave Background */}
            <div className="absolute inset-0 w-full h-full z-0">
              <InteractiveWaveBackground
                amount={0.85}
                speed={1}
                amplitude={0.5}
                hoverForce={1.5}
                seed={0.5}
                resolution={0.5}
                stroke="#F5F1E6"
                background="#000000"
                className="w-full h-full"
              />
            </div>
            
            {/* Centered Content */}
            <div className="relative z-10 max-w-5xl mx-auto text-center px-6 lg:px-12">
              <motion.h1
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="font-merriweather text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-foreground leading-tight mb-8"
              >
                Technology Built for What's Next
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="text-muted-foreground text-lg md:text-xl lg:text-2xl max-w-4xl mx-auto leading-relaxed font-poppins font-light"
              >
                We design, build, and integrate intelligent digital systems that scale 
                with your business —<br />
                from software and platforms to security and automation.
              </motion.p>
            </div>
          </section>

          {/* Our Services Section with 3D Cards */}
          <section className="relative overflow-hidden">
            {/* Sparkles Background for Services Section */}
            <div className="absolute inset-0 w-full h-full z-0 pointer-events-none">
              <SparklesBackground
                background="transparent"
                particleColor="#F5F1E6"
                particleColor2="#FFFFFF"
                particleColor3="#CCCCCC"
                particleDensity={100}
                minSize={0.8}
                maxSize={1.6}
                speed={0.6}
                particleShape="star"
                enableTrail={false}
                enableTwinkle={true}
                className="w-full h-full"
              />
            </div>
            
            <div className="relative z-10">
              <ServiceCards3D />
            </div>
          </section>

          {/* CTA Section with Shooting Stars */}
          <section className="relative overflow-hidden">
            <div className="absolute inset-0 w-full h-full z-0 pointer-events-none">
              <ShootingStarsBackground
                starCount={6}
                minSpeed={3}
                maxSpeed={7}
                minLength={80}
                maxLength={180}
                colors={["#FFFFFF", "#F5F1E6", "#881D1D"]}
                backgroundColor="transparent"
                frequency={90}
                className="w-full h-full"
              />
            </div>
            <div className="relative z-10">
              <CTASection />
            </div>
          </section>
        </main>
        
        {/* Footer with Sparkles */}
        <div className="relative overflow-hidden">
          <div className="absolute inset-0 w-full h-full z-0 pointer-events-none">
            <SparklesBackground
              background="transparent"
              particleColor="#FFFFFF"
              particleColor2="#F5F1E6"
              particleColor3="#CCCCCC"
              particleDensity={60}
              minSize={0.4}
              maxSize={1.0}
              speed={0.3}
              particleShape="diamond"
              enableTrail={false}
              enableTwinkle={true}
              className="w-full h-full"
            />
          </div>
          <div className="relative z-10">
            <Footer />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Services;
