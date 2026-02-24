import FloatingParticlesBackground from "@/components/FloatingParticlesBackground";
import ShootingStarsBackground from "@/components/ShootingStarsBackground";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import WhyStarsetSection from "@/components/WhyStarsetSection";
import WhatWeDoSection from "@/components/WhatWeDoSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="relative min-h-screen bg-background overflow-hidden">
      <div className="fixed inset-0 z-0">
        <FloatingParticlesBackground
          particleCount={80}
          particleSize={3}
          particleOpacity={0.4}
          glowIntensity={8}
          movementSpeed={0.3}
          mouseInfluence={120}
          backgroundColor="transparent"
          particleColor="#ffffff"
          mouseGravity="attract"
          gravityStrength={30}
          glowAnimation="ease"
          particleInteraction={true}
          interactionType="bounce"
        />
      </div>
      <div className="relative z-10">
        <Header />
        <main>
          <HeroSection />
          <WhyStarsetSection />
          <WhatWeDoSection />
          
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

export default Index;
