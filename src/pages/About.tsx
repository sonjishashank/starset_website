import ParticleBackground from "@/components/ParticleBackground";
import InteractiveDotGrid from "@/components/InteractiveDotGrid";
import ShootingStarsBackground from "@/components/ShootingStarsBackground";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CTASection from "@/components/CTASection";
import { motion, AnimatePresence } from "framer-motion";
import { Target, Telescope, Lightbulb, ShieldCheck, Palette, Handshake, Code2, Users, Layers, CalendarDays, X, CheckCircle2 } from "lucide-react";
import { useState } from "react";

const values = [
  {
    title: "Innovation with Purpose",
    description: "We build technology that solves real problems — not just impressive ideas on paper. Every feature we ship has a reason.",
    icon: Lightbulb,
    color: "#facc15",
  },
  {
    title: "Quality & Reliability",
    description: "Every system we deliver is engineered for performance, stability, and long-term value. We don't cut corners on the things that matter.",
    icon: ShieldCheck,
    color: "#34d399",
  },
  {
    title: "Design & Usability",
    description: "Great technology should be invisible to the user — intuitive, clean, and human-centric by default, not as an afterthought.",
    icon: Palette,
    color: "#a78bfa",
  },
  {
    title: "Integrity & Ownership",
    description: "We believe in transparency, honesty, and working as true partners — taking ownership of outcomes, not just deliverables.",
    icon: Handshake,
    color: "#38bdf8",
  },
  {
    title: "Engineering Excellence",
    description: "We hold our craft to a high standard. Clean architecture, thoughtful code, and systems built to last are non-negotiable for us.",
    icon: Code2,
    color: "#fb923c",
  },
  {
    title: "Client-Centered Delivery",
    description: "Your goals are our north star. We communicate clearly, adapt quickly, and measure success by the impact we create for you.",
    icon: Users,
    color: "#f472b6",
  },
];

const teamMembers = [
  {
    name: "Abdul Aziz Omer Shaik",
    role: "Managing Director",
    skills: ["Project Leadership", "Client Strategy", "Operations Management", "Business Development"],
    specialty: "Leads company direction, oversees major projects, and drives client relationships with strategic execution.",
    gradient: "from-[#1a0a2e] to-[#0a0014]",
    accent: "#a78bfa",
    image: "/Abdul Aziz.jpg",
    about: "Abdul leads Starset's overall direction, managing project execution, client relationships, and new strategic initiatives. He ensures that every undertaking aligns with the company's standards for quality, performance, and long-term growth.",
    focus: [
      "Project Planning & Execution",
      "Client Communication & Strategy",
      "Operational Oversight",
      "Business Development"
    ],
    projects: ["CampusChain", "Vehicle Handover System", "Velemegna Digital Platforms"]
  },
  {
    name: "Shashank Sonji",
    role: "Head of Development",
    skills: ["Backend Architecture", "Database Systems", "Tech Strategy", "Roadmapping"],
    specialty: "Oversees system architecture, backend development, and technical planning while shaping product and financial strategy.",
    gradient: "from-[#0a1929] to-[#001a35]",
    accent: "#38bdf8",
    image: "/Shashank Sonji.jpg",
    about: "Shashank oversees technical architecture, backend systems, and database design across major projects. He plays a key role in defining technology stacks, planning roadmaps, and ensuring scalable, secure system implementations.",
    focus: [
      "Backend Architecture",
      "Database Engineering",
      "Technical Roadmapping",
      "System Security & Optimization"
    ],
    projects: ["CampusChain", "Vehicle Handover System", "Legacy System Modernization"]
  },
  {
    name: "Vishnukanth Rajendra Panchal",
    role: "Hardware & IoT Lead",
    skills: ["IoT Systems", "Embedded Integration", "Network Setup", "Infrastructure"],
    specialty: "Designs and deploys hardware-driven systems, IoT integrations, and connected infrastructure solutions.",
    gradient: "from-[#0a2e1a] to-[#001a0a]",
    accent: "#34d399",
    image: "/Vishnukanth.jpg",
    about: "Vishnukanth focuses on hardware integration, IoT systems, and infrastructure deployment. He bridges the gap between physical devices and digital platforms to create connected, intelligent environments.",
    focus: [
      "IoT System Integration",
      "Embedded Hardware Setup",
      "Network & Infrastructure",
      "Smart Automation Systems"
    ],
    projects: ["IoT & Automation Systems", "Infrastructure Deployments"]
  },
  {
    name: "Mariam A.R",
    role: "Design Lead",
    skills: ["UI/UX Design", "Visual Systems", "Color Strategy", "User Experience"],
    specialty: "Crafts intuitive interfaces and cohesive design systems that define Starset's visual identity.",
    gradient: "from-[#2e0a1a] to-[#1a000a]",
    accent: "#f472b6",
    image: "/Mariam.jpg",
    about: "Mariam shapes Starset's visual identity and user experience across platforms. She leads interface design, color systems, and usability planning to ensure every product is intuitive, consistent, and visually cohesive.",
    focus: [
      "UI/UX Design",
      "Design Systems & Branding",
      "Interface Prototyping",
      "User Experience Strategy"
    ],
    projects: ["Velemegna Websites", "Social-Sphere Platform", "CampusChain UI"]
  },
  {
    name: "Shradha Biradar",
    role: "Frontend & QA Engineer",
    skills: ["Frontend Development", "Interface Testing", "User Validation", "UI Implementation"],
    specialty: "Bridges design and engineering through frontend execution and quality assurance testing.",
    gradient: "from-[#2e1a0a] to-[#1a0a00]",
    accent: "#fb923c",
    image: "/Shradha Biradar.jpg",
    about: "Shradha works at the intersection of frontend development and quality assurance. She ensures user interfaces are implemented accurately while validating system functionality and performance through structured testing.",
    focus: [
      "Frontend Implementation",
      "UI Testing & Validation",
      "User Flow Optimization",
      "Functional Verification"
    ],
    projects: ["CampusChain", "Velemegna Platforms", "Internal Business Systems"]
  },
  {
    name: "Riyan Shakeb",
    role: "Business & Outreach Lead",
    skills: ["Client Acquisition", "Social Strategy", "Brand Communication", "Business Operations"],
    specialty: "Drives outreach, manages brand presence, and strengthens business relationships across platforms.",
    gradient: "from-[#0a1a2e] to-[#000a1a]",
    accent: "#6366f1",
    image: "/Riyan Shakeb.jpg",
    about: "Riyan manages outreach initiatives, brand communication, and client engagement. He strengthens Starset's public presence while supporting business operations and strategic growth efforts.",
    focus: [
      "Client Acquisition",
      "Social Media Strategy",
      "Brand Communication",
      "Business Coordination"
    ],
    projects: ["Social-Sphere Collaboration", "Client Engagement Initiatives"]
  },
];

const About = () => {
  const [selectedMember, setSelectedMember] = useState<typeof teamMembers[0] | null>(null);

  return (
    <div className="relative min-h-screen bg-background overflow-hidden">
      <ParticleBackground />
      <div className="relative z-10">
        <Header />
        <main>
          {/* Full-Screen Hero Section with Interactive Dot Grid */}
          <section className="relative w-full h-screen flex items-center justify-center overflow-hidden">
            {/* Full-Screen Interactive Dot Grid Background */}
            <div className="absolute inset-0 w-full h-full z-0">
              <InteractiveDotGrid
                dotSize={2}
                dotSpacing={25}
                dotColor="#FFFFFF"
                backgroundColor="transparent"
                distortionRadius={120}
                distortionStrength={40}
                animationSpeed={0.12}
                className="w-full h-full"
              />
            </div>

            {/* Centered Content */}
            <div className="relative z-10 max-w-5xl mx-auto text-center px-6 lg:px-12 -mt-40">
              <motion.h1
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="font-merriweather text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold text-white leading-tight"
              >
                About Us
              </motion.h1>
            </div>
          </section>

          {/* Mission & Vision Section - Full-width dark with split layout */}
          <section className="relative py-32 px-6 overflow-hidden">
            <div className="relative z-10 max-w-7xl mx-auto">
              <div className="grid md:grid-cols-5 gap-12 items-start">
                {/* Left Column - 40% */}
                <motion.div
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                  className="md:col-span-2"
                >
                  <div className="inline-block border border-[#881D1D]/50 text-[#881D1D] bg-[#881D1D]/10 rounded-full px-4 py-1 text-xs tracking-widest mb-6">
                    THE FOUNDATION
                  </div>

                  <h2 className="font-merriweather text-5xl font-bold text-foreground mb-6 leading-tight">
                    Built on Purpose.<br />Driven by Precision.
                  </h2>

                  <p className="text-muted-foreground text-base leading-relaxed mb-8 font-poppins">
                    Starset Solutions was founded on the belief that great technology is never accidental — it's engineered, intentional, and built to outlast the problem it was designed to solve.
                  </p>

                  <hr className="border-white/10 my-8" />

                  <div className="flex gap-4">
                    <div className="flex items-center gap-2 text-sm font-poppins text-muted-foreground border border-white/10 rounded-full px-4 py-2 bg-white/5">
                      <Layers className="w-4 h-4" />
                      50+ Projects
                    </div>
                    <div className="flex items-center gap-2 text-sm font-poppins text-muted-foreground border border-white/10 rounded-full px-4 py-2 bg-white/5">
                      <CalendarDays className="w-4 h-4" />
                      5+ Years
                    </div>
                  </div>
                </motion.div>

                {/* Right Column - 60% */}
                <motion.div
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                  className="md:col-span-3 space-y-4"
                >
                  {/* Mission Card */}
                  <motion.div
                    whileHover={{ y: -4 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    className="bg-white/5 border-2 border-[#881D1D]/50 rounded-2xl p-8 hover:border-[#881D1D] transition-colors duration-300"
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 rounded-xl bg-[#881D1D]/15 border border-[#881D1D]/30 flex items-center justify-center">
                        <Target className="w-5 h-5 text-[#881D1D]" />
                      </div>
                      <span className="text-xs tracking-widest text-[#881D1D] font-poppins">MISSION</span>
                    </div>
                    <h3 className="text-xl font-semibold text-foreground mb-3 font-merriweather">
                      To engineer solutions that matter
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed font-poppins">
                      We design and deliver intelligent, reliable, and future-ready technology solutions that solve real-world problems, empower organizations, and create measurable impact through engineering excellence.
                    </p>
                  </motion.div>

                  {/* Vision Card */}
                  <motion.div
                    whileHover={{ y: -4 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    className="bg-white/5 border-2 border-[#38bdf8]/50 rounded-2xl p-8 hover:border-[#38bdf8] transition-colors duration-300"
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 rounded-xl bg-[#38bdf8]/15 border border-[#38bdf8]/30 flex items-center justify-center">
                        <Telescope className="w-5 h-5 text-[#38bdf8]" />
                      </div>
                      <span className="text-xs tracking-widest text-[#38bdf8] font-poppins">VISION</span>
                    </div>
                    <h3 className="text-xl font-semibold text-foreground mb-3 font-merriweather">
                      To become the world's most trusted engineering partner
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed font-poppins">
                      To be recognized globally as the team organizations turn to when the problem is hard, the stakes are high, and the solution needs to last — building digital infrastructure that stands the test of time.
                    </p>
                  </motion.div>
                </motion.div>
              </div>
            </div>
          </section>

          {/* Our Values Section - Dark with 3-column grid */}
          <section className="relative py-28 px-6">
            <div className="max-w-6xl mx-auto">
              {/* Header */}
              <div className="text-center mb-16">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="inline-block border border-white/20 text-white/50 bg-transparent rounded-full px-4 py-1 text-xs tracking-widest mb-6"
                >
                  WHAT WE STAND FOR
                </motion.div>

                <motion.h2
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  className="font-merriweather text-5xl font-bold text-foreground mb-4"
                >
                  Our Values
                </motion.h2>

                <motion.p
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="text-muted-foreground text-lg font-poppins max-w-xl mx-auto"
                >
                  These aren't poster words. They're the decisions we make when it's inconvenient.
                </motion.p>
              </div>

              {/* Values Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-16">
                {values.map((value, index) => (
                  <motion.div
                    key={value.title}
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                    whileHover={{ scale: 1.02, y: -4 }}
                    className="backdrop-blur-md bg-white/[0.03] border border-white/10 rounded-2xl p-7 flex flex-col gap-4 hover:border-white/20 hover:bg-white/[0.05] transition-all duration-300 group shadow-lg"
                  >
                    <div
                      className="w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-300"
                      style={{
                        backgroundColor: `${value.color}15`,
                        boxShadow: `0 0 20px ${value.color}00`,
                      }}
                    >
                      <value.icon className="w-5 h-5" style={{ color: value.color }} />
                    </div>

                    <h3 className="text-lg font-semibold text-foreground font-merriweather">
                      {value.title}
                    </h3>

                    <p className="text-sm text-muted-foreground font-poppins leading-relaxed">
                      {value.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* Meet the Team Section - Dark editorial with shooting stars */}
          <section className="relative py-32 px-6 overflow-hidden">
            <div className="relative z-10 max-w-6xl mx-auto">
              {/* Header */}
              <div className="text-center mb-16">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="inline-block border border-white/20 text-white/50 bg-transparent rounded-full px-4 py-1 text-xs tracking-widest mb-6"
                >
                  THE PEOPLE
                </motion.div>

                <motion.h2
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  className="font-merriweather text-5xl font-bold text-foreground mb-4"
                >
                  Meet the Team
                </motion.h2>

                <motion.p
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="text-muted-foreground text-lg font-poppins max-w-2xl mx-auto"
                >
                  A driven group of young innovators building intelligent systems, scalable platforms, and future-ready solutions.
                </motion.p>
              </div>

              {/* Team Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
                {teamMembers.map((member, index) => (
                  <motion.div
                    key={member.name}
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.08 }}
                    whileHover={{ y: -8, boxShadow: `0 20px 40px ${member.accent}20` }}
                    onClick={() => setSelectedMember(member)}
                    className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden group cursor-pointer hover:border-white/20 transition-all duration-300"
                  >
                    {/* Photo Area */}
                    <div
                      className={`h-48 relative bg-gradient-to-br ${member.gradient} flex items-center justify-center overflow-hidden`}
                    >
                      {member.image ? (
                        <>
                          <img
                            src={member.image}
                            alt={member.name}
                            className="w-full h-full object-cover"
                          />
                          <div
                            className="absolute inset-0 opacity-15 group-hover:opacity-25 transition-opacity duration-300"
                            style={{
                              background: `radial-gradient(circle at center, ${member.accent}40 0%, transparent 70%)`,
                            }}
                          />
                        </>
                      ) : (
                        <>
                          <div
                            className="absolute inset-0 opacity-15 group-hover:opacity-25 transition-opacity duration-300"
                            style={{
                              background: `radial-gradient(circle at center, ${member.accent}40 0%, transparent 70%)`,
                            }}
                          />
                          <span className="text-4xl font-bold text-white/20 font-merriweather relative z-10">
                            {member.name.split(' ').map(n => n[0]).join('')}
                          </span>
                        </>
                      )}
                    </div>

                    {/* Info Area */}
                    <div className="p-5">
                      <h4 className="text-base font-semibold text-foreground font-merriweather mb-1">
                        {member.name}
                      </h4>
                      <p className="text-xs text-muted-foreground font-poppins uppercase tracking-widest mb-3">
                        {member.role}
                      </p>

                      {/* Skill Tags */}
                      <div className="flex flex-wrap gap-1.5 mb-3">
                        {member.skills.slice(0, 3).map((skill) => (
                          <span
                            key={skill}
                            className="text-[10px] font-poppins px-2 py-1 rounded-full bg-white/5 border border-white/10 text-muted-foreground"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>

                      <p className="text-xs text-muted-foreground font-poppins leading-relaxed">
                        {member.specialty}
                      </p>
                    </div>
                  </motion.div>
                ))}

                {/* Open Position Card 1 */}
                <motion.div
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: teamMembers.length * 0.08 }}
                  whileHover={{ y: -8, boxShadow: "0 20px 40px rgba(136, 29, 29, 0.2)" }}
                  onClick={() => setSelectedMember({
                    name: "This Could Be You",
                    role: "Open Position",
                    skills: ["Engineering", "Design", "Strategy", "Innovation"],
                    specialty: "We're always looking for driven individuals ready to build, innovate, and grow with us.",
                    gradient: "from-[#881D1D]/20 to-[#881D1D]/5",
                    accent: "#881D1D",
                    image: null,
                    about: "Starset is growing, and we're looking for individuals who are driven, curious, and ready to build real-world technology solutions. If you're passionate about engineering, design, or business strategy, your journey could start here.",
                    focus: [
                      "Ownership & Accountability",
                      "Curiosity & Continuous Learning",
                      "Strong Execution Mindset",
                      "Team Collaboration"
                    ],
                    projects: ["Explore open roles and apply to become part of the team."]
                  })}
                  className="bg-gradient-to-br from-[#881D1D]/10 to-[#881D1D]/5 border border-[#881D1D]/30 rounded-2xl overflow-hidden group cursor-pointer hover:border-[#881D1D]/50 transition-all duration-300"
                >
                  <div className="h-48 relative bg-gradient-to-br from-[#881D1D]/20 to-[#881D1D]/5 flex items-center justify-center">
                    <div className="absolute inset-0 opacity-20 group-hover:opacity-30 transition-opacity duration-300"
                      style={{
                        background: "radial-gradient(circle at center, #881D1D40 0%, transparent 70%)",
                      }}
                    />
                    <span className="text-4xl font-bold text-white/30 font-merriweather relative z-10">?</span>
                  </div>

                  <div className="p-5">
                    <h4 className="text-base font-semibold text-foreground font-merriweather mb-1">
                      This Could Be You
                    </h4>
                    <p className="text-xs text-muted-foreground font-poppins uppercase tracking-widest mb-3">
                      Open Position
                    </p>

                    <div className="flex flex-wrap gap-1.5 mb-3">
                      {["Engineering", "Design", "Strategy"].map((skill) => (
                        <span
                          key={skill}
                          className="text-[10px] font-poppins px-2 py-1 rounded-full bg-[#881D1D]/10 border border-[#881D1D]/20 text-[#881D1D]"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>

                    <p className="text-xs text-muted-foreground font-poppins leading-relaxed mb-3">
                      We're always looking for driven individuals ready to build, innovate, and grow with us.
                    </p>

                    <a
                      href="https://docs.google.com/forms/d/e/1FAIpQLSdN3Su0Y4Ylmam1Z1OivveSB2KWRlZ1n7wj_fD1Z8RkWvRT0w/viewform"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block text-xs font-poppins font-semibold text-[#881D1D] hover:text-[#a82828] transition-colors duration-200"
                    >
                      Apply Now →
                    </a>
                  </div>
                </motion.div>

                {/* Open Position Card 2 */}
                <motion.div
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: (teamMembers.length + 1) * 0.08 }}
                  whileHover={{ y: -8, boxShadow: "0 20px 40px rgba(56, 189, 248, 0.2)" }}
                  className="bg-gradient-to-br from-[#38bdf8]/10 to-[#38bdf8]/5 border border-[#38bdf8]/30 rounded-2xl overflow-hidden group cursor-pointer hover:border-[#38bdf8]/50 transition-all duration-300"
                >
                  <div className="h-48 relative bg-gradient-to-br from-[#38bdf8]/20 to-[#38bdf8]/5 flex items-center justify-center">
                    <div className="absolute inset-0 opacity-20 group-hover:opacity-30 transition-opacity duration-300"
                      style={{
                        background: "radial-gradient(circle at center, #38bdf840 0%, transparent 70%)",
                      }}
                    />
                    <span className="text-4xl font-bold text-white/30 font-merriweather relative z-10">+</span>
                  </div>

                  <div className="p-5">
                    <h4 className="text-base font-semibold text-foreground font-merriweather mb-1">
                      Join the Team
                    </h4>
                    <p className="text-xs text-muted-foreground font-poppins uppercase tracking-widest mb-3">
                      We're Hiring
                    </p>

                    <div className="flex flex-wrap gap-1.5 mb-3">
                      {["Ownership", "Curiosity", "Growth"].map((skill) => (
                        <span
                          key={skill}
                          className="text-[10px] font-poppins px-2 py-1 rounded-full bg-[#38bdf8]/10 border border-[#38bdf8]/20 text-[#38bdf8]"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>

                    <p className="text-xs text-muted-foreground font-poppins leading-relaxed mb-3">
                      If you're passionate about technology and real-world impact, your place might be here.
                    </p>

                    <a
                      href="/career"
                      className="inline-block text-xs font-poppins font-semibold text-[#38bdf8] hover:text-[#5ccfff] transition-colors duration-200"
                    >
                      View Open Positions →
                    </a>
                  </div>
                </motion.div>
              </div>
            </div>
          </section>

          {/* Team Member Modal */}
          <AnimatePresence>
            {selectedMember && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedMember(null)}
                className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 md:p-6 overflow-y-auto"
              >
                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.9, opacity: 0 }}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  onClick={(e) => e.stopPropagation()}
                  className="bg-background border border-white/20 rounded-2xl md:rounded-3xl overflow-hidden max-w-3xl w-full relative my-auto max-h-[90vh] overflow-y-auto"
                >
                  {/* Close Button */}
                  <button
                    onClick={() => setSelectedMember(null)}
                    className="absolute top-4 right-4 md:top-6 md:right-6 z-10 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 flex items-center justify-center transition-colors duration-200"
                  >
                    <X className="w-5 h-5 text-white" />
                  </button>

                  {/* Top Section - Hero Area */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6 md:p-8">
                    {/* Left - Profile Image */}
                    <div className="flex items-center justify-center">
                      <div
                        className={`w-40 h-40 md:w-48 md:h-48 rounded-2xl bg-gradient-to-br ${selectedMember.gradient} flex items-center justify-center relative overflow-hidden`}
                        style={{
                          boxShadow: `0 20px 60px ${selectedMember.accent}40`
                        }}
                      >
                        {selectedMember.image ? (
                          <>
                            <img
                              src={selectedMember.image}
                              alt={selectedMember.name}
                              className="w-full h-full object-cover rounded-2xl"
                            />
                            <div
                              className="absolute inset-0 opacity-20 rounded-2xl"
                              style={{
                                background: `radial-gradient(circle at center, ${selectedMember.accent}60 0%, transparent 70%)`,
                              }}
                            />
                          </>
                        ) : (
                          <>
                            <div
                              className="absolute inset-0 opacity-20 rounded-2xl"
                              style={{
                                background: `radial-gradient(circle at center, ${selectedMember.accent}60 0%, transparent 70%)`,
                              }}
                            />
                            <span className="text-6xl font-bold text-white/30 font-merriweather relative z-10">
                              {selectedMember.name.split(' ').map(n => n[0]).join('')}
                            </span>
                          </>
                        )}
                      </div>
                    </div>

                    {/* Right - Info */}
                    <div className="flex flex-col justify-center">
                      <h2 className="text-xl md:text-2xl font-bold text-foreground font-merriweather mb-1">
                        {selectedMember.name}
                      </h2>
                      <div
                        className="h-0.5 w-12 mb-2"
                        style={{ backgroundColor: selectedMember.accent }}
                      />
                      <p className="text-xs text-muted-foreground font-poppins uppercase tracking-widest mb-3">
                        {selectedMember.role}
                      </p>

                      {/* Skill Tags */}
                      <div className="flex flex-wrap gap-1.5 mb-3">
                        {selectedMember.skills.map((skill) => (
                          <span
                            key={skill}
                            className="text-[10px] font-poppins px-2 py-1 rounded-full border"
                            style={{
                              backgroundColor: `${selectedMember.accent}15`,
                              borderColor: `${selectedMember.accent}40`,
                              color: selectedMember.accent
                            }}
                          >
                            {skill}
                          </span>
                        ))}
                      </div>

                      <p className="text-xs text-muted-foreground font-poppins leading-relaxed">
                        {selectedMember.specialty}
                      </p>
                    </div>
                  </div>

                  {/* Divider */}
                  <div className="border-t border-white/10 mx-6 md:mx-8" />

                  {/* About Section */}
                  <div className="px-6 md:px-8 py-6">
                    <h3 className="text-xs font-semibold text-foreground font-poppins uppercase tracking-widest mb-2">
                      About
                    </h3>
                    <p className="text-sm text-muted-foreground font-poppins leading-relaxed">
                      {selectedMember.about}
                    </p>
                  </div>

                  {/* Primary Focus Section */}
                  <div className="px-6 md:px-8 pb-6 md:pb-8">
                    <h3 className="text-xs font-semibold text-foreground font-poppins uppercase tracking-widest mb-3">
                      Primary Focus
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {selectedMember.focus.map((item) => (
                        <div key={item} className="flex items-start gap-2">
                          <CheckCircle2
                            className="w-3.5 h-3.5 mt-0.5 flex-shrink-0"
                            style={{ color: selectedMember.accent }}
                          />
                          <span className="text-xs text-muted-foreground font-poppins">
                            {item}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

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

export default About;
