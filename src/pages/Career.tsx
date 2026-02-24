import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GridBackground from "@/components/GridBackground";
import SparklesBackground from "@/components/SparklesBackground";
import TiltCard from "@/components/TiltCard";
import { motion } from "framer-motion";
import { MapPin, Briefcase, Rocket, TrendingUp, Users, Search } from "lucide-react";
import { useState } from "react";

const positions = [
  {
    title: "Database Engineer",
    department: "Engineering",
    location: "Remote",
    type: "Part-Time",
    experience: "Fresher",
    description: "Work on designing, optimizing, and maintaining modern database systems that power scalable applications and enterprise platforms.",
    skills: ["MySQL", "Supabase", "Cloud Databases", "MongoDB"],
  },
  {
    title: "Testing Engineer (QA)",
    department: "Quality Assurance",
    location: "Remote",
    type: "Full-Time",
    experience: "2+ Years",
    description: "Ensure software reliability and performance through comprehensive testing processes, automation strategies, and database validation.",
    skills: ["Manual Testing", "Automation Testing", "Database Testing"],
  },
  {
    title: "DevOps Engineer",
    department: "Operations",
    location: "Remote",
    type: "Full-Time",
    experience: "2+ Years",
    description: "Build and manage deployment pipelines, cloud infrastructure, and system reliability frameworks to support scalable applications.",
    skills: ["CI/CD Pipelines", "Cloud Platforms", "Version Control"],
  },
  {
    title: "Client Acquisition Executive",
    department: "Sales",
    location: "On-Site (Bidar)",
    type: "Full-Time",
    experience: "Fresher",
    description: "Drive business growth by identifying opportunities, building client relationships, and presenting Starset's solutions effectively.",
    skills: ["Sales Strategy", "Presentation Skills", "CRM Tools", "Communication"],
  },
];

const benefits = [
  {
    icon: Rocket,
    title: "Innovative Projects",
    description: "Work on cutting-edge technology that pushes the boundries of what's possible",
  },
  {
    icon: TrendingUp,
    title: "Career Growth",
    description: "We invest in your development with continuous learning experience and mentorship oppurtunities",
  },
  {
    icon: Users,
    title: "Collabarative Culture",
    description: "Join a diverse team of experts who thrive on teamwork and shared success",
  },
  {
    icon: Briefcase,
    title: "Competeive Benefits",
    description: "Enjoy a comprehensive beneifts package designed to support your well-being.",
  },
];

const Career = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredPositions = positions.filter((position) =>
    position.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="relative min-h-screen bg-background overflow-hidden">
      {/* Sparkles Background for entire page */}
      <div className="fixed inset-0 w-full h-full z-0 pointer-events-none">
        <SparklesBackground
          sparkleCount={80}
          className="w-full h-full"
        />
      </div>
      
      <div className="relative z-10">
        <Header />
        
        {/* Hero Section with Grid Background */}
        <section className="relative min-h-[60vh] flex items-center justify-center">
          <GridBackground />
          <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="font-merriweather text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6"
            >
              Shape The Future With Us
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-muted-foreground text-lg md:text-xl mb-8 font-poppins"
            >
              Join Starset's constellation of innovators and be a part of a<br />
              team that's building the technology of tommorow
            </motion.p>
            <motion.button
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              onClick={() => {
                const openPositionsSection = document.getElementById('open-positions');
                if (openPositionsSection) {
                  openPositionsSection.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="px-8 py-3 border border-foreground text-foreground rounded-full hover:bg-foreground hover:text-background transition-colors duration-300 cursor-pointer"
            >
              View Open Positions
            </motion.button>
          </div>
        </section>

        {/* Why Starset Section */}
        <section className="py-20 px-6 lg:px-12 mt-16 bg-transparent">
          <div className="max-w-6xl mx-auto">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-3xl md:text-4xl font-bold text-white text-center mb-16 font-merriweather"
            >
              WHY STARSET
            </motion.h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={benefit.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="group"
                >
                  <div className="relative overflow-hidden backdrop-blur-sm bg-white/[0.02] rounded-2xl p-6 border border-white/10 h-full hover:border-white/20 hover:bg-white/[0.05] hover:-translate-y-2 transition-all duration-300">
                    {/* Icon with Enhanced Styling */}
                    <div className="relative z-10 w-12 h-12 bg-gradient-to-br from-primary/20 to-accent/20 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                      <benefit.icon className="w-6 h-6 text-primary group-hover:text-accent transition-colors duration-300" />
                    </div>
                    
                    {/* Content */}
                    <div className="relative z-10">
                      <h3 className="font-semibold text-lg text-white mb-3 font-poppins group-hover:text-primary transition-colors duration-300">
                        {benefit.title}
                      </h3>
                      <p className="text-gray-300 text-sm leading-relaxed font-poppins">
                        {benefit.description}
                      </p>
                    </div>
                    
                    {/* Subtle Glow Effect on hover */}
                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Open Positions Section */}
        <section id="open-positions" className="py-20 px-6 lg:px-12 bg-transparent">
          <div className="max-w-5xl mx-auto">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="font-merriweather text-3xl md:text-4xl font-bold text-white mb-4"
            >
              Open Positions
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.05 }}
              className="text-gray-300 text-base md:text-lg mb-8 font-poppins"
            >
              Join Starset and work on intelligent systems, scalable platforms, and real-world technology solutions. We're building a team driven by innovation, ownership, and engineering excellence.
            </motion.p>

            {/* Search Bar */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mb-8"
            >
              <div className="relative max-w-xl">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 z-10" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search Job Title or Keywords"
                  className="w-full pl-12 pr-4 py-3 backdrop-blur-md bg-white/5 border border-white/10 rounded-lg text-white placeholder:text-gray-400 focus:outline-none focus:border-white/30 focus:bg-white/10 font-merriweather transition-all duration-300 relative"
                />
              </div>
            </motion.div>

            {/* Job Listings */}
            <div className="space-y-6">
              {filteredPositions.map((position, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                  className="backdrop-blur-sm bg-white/[0.02] rounded-xl p-6 border border-white/10 hover:border-white/20 hover:bg-white/[0.05] hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 relative"
                >
                  <div className="relative z-10">
                    <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-4">
                      <div className="flex-1">
                        <h3 className="font-merriweather text-xl font-bold text-white mb-3">
                          {position.title}
                        </h3>
                        <div className="flex flex-wrap items-center gap-4 text-gray-300 text-sm font-poppins mb-4">
                          <span className="flex items-center gap-2">
                            <Briefcase className="w-4 h-4" />
                            {position.department}
                          </span>
                          <span className="flex items-center gap-2">
                            <MapPin className="w-4 h-4" />
                            {position.location}
                          </span>
                          <span className="px-3 py-1 bg-white/10 border border-white/20 rounded-full text-xs text-white">
                            {position.type}
                          </span>
                        </div>
                      </div>
                      <a 
                        href="https://docs.google.com/forms/d/e/1FAIpQLSdN3Su0Y4Ylmam1Z1OivveSB2KWRlZ1n7wj_fD1Z8RkWvRT0w/viewform"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-6 py-2.5 bg-white/10 backdrop-blur-sm text-white border border-white/20 rounded-lg font-medium hover:bg-white/20 hover:border-white/30 transition-all duration-300 whitespace-nowrap font-poppins text-sm flex items-center gap-2 group/btn"
                      >
                        Apply Now
                        <svg className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                        </svg>
                      </a>
                    </div>

                    <div className="mb-4">
                      <h4 className="text-sm font-semibold text-white mb-2 font-poppins">Required Experience</h4>
                      <p className="text-gray-300 text-sm font-poppins">{position.experience}</p>
                    </div>

                    <div>
                      <h4 className="text-sm font-semibold text-white mb-3 font-poppins">Key Skills</h4>
                      <div className="flex flex-wrap gap-2">
                        {position.skills.map((skill, skillIndex) => (
                          <span
                            key={skillIndex}
                            className="px-4 py-2 bg-white/5 border border-white/10 text-gray-200 rounded-lg text-sm font-poppins hover:bg-white/10 hover:border-white/20 transition-all duration-200"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Join Starset Section */}
        <section className="py-20 px-6 lg:px-12 bg-black">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-black border border-white/10 rounded-2xl p-10 md:p-12 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 relative overflow-hidden group"
            >
              {/* Glass shine effect on hover */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
              </div>

              <div className="grid md:grid-cols-2 gap-12 items-start relative z-10">
                {/* Left Side - Heading & Description */}
                <div>
                  <h2 className="font-merriweather text-3xl md:text-4xl font-bold text-white mb-4">
                    Why Join Starset?
                  </h2>
                  <p className="font-poppins text-base md:text-lg text-gray-300 leading-relaxed">
                    We're building technology that matters — and we're looking for people who want to grow while building it.
                  </p>
                </div>

                {/* Right Side - Bullet Points with Check Icons */}
                <div className="space-y-5">
                  {[
                    "Hands-on exposure to production systems",
                    "Remote flexibility",
                    "Mentorship & cross-team learning",
                    "Fast-moving engineering culture",
                  ].map((item, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: index * 0.1 }}
                      className="flex items-start gap-3 group/item"
                    >
                      {/* Check Icon with Gradient Background */}
                      <div className="relative flex-shrink-0 mt-0.5">
                        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-full blur-sm opacity-0 group-hover/item:opacity-100 transition-opacity duration-300" />
                        <div className="relative w-5 h-5 rounded-full bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center">
                          <svg 
                            className="w-3 h-3 text-white" 
                            fill="none" 
                            stroke="currentColor" 
                            viewBox="0 0 24 24"
                          >
                            <path 
                              strokeLinecap="round" 
                              strokeLinejoin="round" 
                              strokeWidth={3} 
                              d="M5 13l4 4L19 7" 
                            />
                          </svg>
                        </div>
                      </div>
                      <p className="font-poppins text-base text-gray-200 leading-relaxed">
                        {item}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <Footer />
      </div>
    </div>
  );
};

export default Career;
