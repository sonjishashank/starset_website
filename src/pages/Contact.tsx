import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GooeyButton from "@/components/GooeyButton";
import SparklesBackground from "@/components/SparklesBackground";
import { motion } from "framer-motion";
import { useState } from "react";
import { Mail, Phone, MapPin, Clock } from "lucide-react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    countryCode: "+91",
    phone: "",
    message: "",
  });

  const countryCodes = [
    { code: "+1", country: "US/CA" },
    { code: "+44", country: "UK" },
    { code: "+91", country: "India" },
    { code: "+61", country: "Australia" },
    { code: "+81", country: "Japan" },
    { code: "+86", country: "China" },
    { code: "+49", country: "Germany" },
    { code: "+33", country: "France" },
    { code: "+39", country: "Italy" },
    { code: "+34", country: "Spain" },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
  };

  return (
    <div className="relative min-h-screen bg-background overflow-hidden">
      {/* Sparkles Background Layer */}
      <div className="fixed inset-0 w-full h-full z-0 pointer-events-none">
        <SparklesBackground
          particleColor="#881D1D"
          particleColor2="#FFFFFF"
          particleColor3="#CCCCCC"
          particleDensity={120}
          minSize={0.6}
          maxSize={1.4}
          speed={0.8}
          particleShape="star"
          enableTrail={false}
          enableTwinkle={true}
          className="w-full h-full"
        />
      </div>

      <div className="relative z-10">
        <Header />
        <main className="pt-32 pb-20 px-6 lg:px-12">
          <div className="max-w-7xl mx-auto">
            {/* Heading */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <h1 className="font-merriweather text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-foreground mb-4">
                Contact Us
              </h1>
              <p className="font-poppins text-muted-foreground text-base md:text-lg max-w-2xl mx-auto px-4">
                Have a project in mind? Let's discuss how we can help bring your vision to life.
              </p>
            </motion.div>

            {/* Two Column Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
              {/* Contact Information Cards - Left Side (1/3) */}
              <div className="lg:col-span-1 space-y-6">
                <motion.div
                  initial={{ opacity: 0, x: -40 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="bg-black rounded-2xl p-6 border border-white/10 hover:border-primary/30 transition-all duration-300"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                      <Mail className="w-5 h-5 text-primary" />
                    </div>
                    <div className="flex-1">
                      <p className="text-muted-foreground text-xs font-poppins font-medium uppercase tracking-widest mb-2">Email</p>
                      <p className="text-foreground font-poppins font-medium">Starset-services@gmail.com</p>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: -40 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  className="bg-black rounded-2xl p-6 border border-white/10 hover:border-primary/30 transition-all duration-300"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                      <Phone className="w-5 h-5 text-primary" />
                    </div>
                    <div className="flex-1">
                      <p className="text-muted-foreground text-xs font-poppins font-medium uppercase tracking-widest mb-2">Phone</p>
                      <p className="text-foreground font-poppins font-medium">+91 9108613402</p>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: -40 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  className="bg-black rounded-2xl p-6 border border-white/10 hover:border-primary/30 transition-all duration-300"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                      <MapPin className="w-5 h-5 text-primary" />
                    </div>
                    <div className="flex-1">
                      <p className="text-muted-foreground text-xs font-poppins font-medium uppercase tracking-widest mb-2">Address</p>
                      <p className="text-foreground font-poppins font-medium leading-relaxed">
                        Starset Office, 1st Floor<br />
                        Near Jijamata School<br />
                        Bidar, Karnataka 585403
                      </p>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: -40 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.5 }}
                  className="bg-black rounded-2xl p-6 border border-white/10 hover:border-primary/30 transition-all duration-300"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                      <Clock className="w-5 h-5 text-primary" />
                    </div>
                    <div className="flex-1">
                      <p className="text-muted-foreground text-xs font-poppins font-medium uppercase tracking-widest mb-2">Business Hours</p>
                      <p className="text-foreground font-poppins font-medium">Monday - Friday: 9:00 AM - 5:00 PM</p>
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Contact Form - Right Side (2/3) */}
              <motion.div
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="lg:col-span-2 bg-black rounded-2xl border border-white/10 p-8 md:p-10"
              >
                <div className="mb-8">
                  <h2 className="font-merriweather text-xl md:text-2xl lg:text-3xl font-bold text-foreground mb-2">
                    Send us a Message
                  </h2>
                  <p className="font-poppins text-muted-foreground text-sm md:text-base">
                    Fill out the form below, and we'll get back to you shortly.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-foreground text-sm font-medium mb-2 font-poppins">
                        Name
                      </label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-3 rounded-lg bg-background border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all font-poppins"
                        placeholder="Your Name"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-foreground text-sm font-medium mb-2 font-poppins">
                        Email
                      </label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-3 rounded-lg bg-background border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all font-poppins"
                        placeholder="your.email@example.com"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-foreground text-sm font-medium mb-2 font-poppins">
                      Phone
                    </label>
                    <div className="flex gap-2">
                      <select
                        value={formData.countryCode}
                        onChange={(e) => setFormData({ ...formData, countryCode: e.target.value })}
                        className="w-24 sm:w-32 px-2 sm:px-3 py-3 rounded-lg bg-background border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all font-poppins text-sm"
                      >
                        {countryCodes.map((country) => (
                          <option key={country.code} value={country.code}>
                            {country.code}
                          </option>
                        ))}
                      </select>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="flex-1 min-w-0 px-4 py-3 rounded-lg bg-background border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all font-poppins"
                        placeholder="9876543210"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-foreground text-sm font-medium mb-2 font-poppins">
                      Message
                    </label>
                    <textarea
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      rows={6}
                      className="w-full px-4 py-3 rounded-lg bg-background border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all resize-none font-poppins"
                      placeholder="Tell us about your project or inquiry..."
                      required
                    />
                  </div>

                  <div className="pt-2">
                    <GooeyButton
                      label="SEND MESSAGE"
                      background="#881D1D"
                      textColor="#FFFFFF"
                      type="submit"
                      style={{
                        width: "100%",
                        padding: "1rem 2rem",
                        fontSize: "14px",
                        fontWeight: "600",
                        letterSpacing: "0.05em"
                      }}
                    />
                  </div>
                </form>
              </motion.div>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default Contact;
