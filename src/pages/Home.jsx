import { useState } from "react";
import { motion } from "framer-motion";
import AnimatedSection from "../components/AnimatedSection";
import ServiceCard from "../components/ServiceCard";
import ProjectCard from "../components/ProjectCard";

// Video background component (defined inline, but you can move to separate file)
const VideoBackground = ({ videoSrc, children }) => (
  <div className="relative h-screen w-full overflow-hidden">
    <video
      autoPlay
      muted
      loop
      playsInline
      className="absolute inset-0 w-full h-full object-cover"
    >
      <source src={videoSrc} type="video/mp4" />
      <source src={videoSrc.replace('.mp4', '.webm')} type="video/webm" />
      Your browser does not support HTML5 video.
    </video>
    <div className="absolute inset-0 bg-black/50"></div>
    <div className="relative z-10 h-full flex items-center justify-center text-center px-4">
      {children}
    </div>
  </div>
);

const Home = () => {
  const [activeFeature, setActiveFeature] = useState(0);

  // Data
  const coreServices = [
    {
      title: "Electrical Control Systems",
      description: "Design and implementation of advanced electrical control systems.",
      icon: "⚡",
      features: ["PLC programming", "SCADA systems", "Motor control"]
    },
    {
      title: "Power Distribution",
      description: "Commercial and residential power distribution solutions.",
      icon: "🔌",
      features: ["Main panels", "Substations", "Load balancing"]
    },
    {
      title: "Energy Management",
      description: "Smart systems to optimize power consumption.",
      icon: "🌱",
      features: ["Energy audits", "Renewable integration", "Demand management"]
    }
  ];

  const featuredProducts = [
    {
      name: "Smart Power Panel",
      description: "IoT-enabled power distribution panel",
      image: "/images/product1.jpg"
    },
    {
      name: "Industrial PLC",
      description: "Heavy-duty programmable controller",
      image: "/images/product2.jpg"
    },
    {
      name: "Energy Monitor",
      description: "Real-time consumption tracking",
      image: "/images/product3.jpg"
    }
  ];

  const recentProjects = [
    {
      title: "City Power Grid Upgrade",
      client: "Metro City Council",
      year: "2023",
      description: "Upgraded the city's power infrastructure",
      categories: ["Infrastructure", "Distribution"]
    },
    {
      title: "Industrial Automation",
      client: "Manufacturing Corp",
      year: "2022",
      description: "Full automation control systems",
      categories: ["Industrial", "Automation"]
    },
    {
      title: "Commercial Tower Wiring",
      client: "Skyline Developers",
      year: "2022",
      description: "Electrical wiring for 50-story tower",
      categories: ["Commercial", "Wiring"]
    }
  ];

  const features = [
    "30+ Certified Professionals",
    "15 Years of Experience",
    "200+ Completed Projects",
    "24/7 Emergency Support"
  ];

  return (
    <div className="pt-20">
      {/* Hero with Video Background */}
      <VideoBackground videoSrc="/videos/hero-background.mp4">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="max-w-4xl mx-auto"
        >
          <h1 className="text-4xl md:text-6xl font-bold mb-4 text-white">
            Powering Your Future
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-white">
            Innovative electrical control and power solutions for industrial, commercial, and residential applications
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-blue-700 hover:bg-blue-800 text-white font-bold py-3 px-8 rounded-full text-lg"
          >
            Get a Quote
          </motion.button>
        </motion.div>
      </VideoBackground>

      {/* Core Services */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Our Core Services
            </h2>
            <div className="w-20 h-1 bg-blue-700 mx-auto mb-6" />
            <p className="text-gray-600 max-w-2xl mx-auto">
              We provide comprehensive electrical control and power services
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {coreServices.map((service, index) => (
              <AnimatedSection key={index} delay={index * 0.1}>
                <ServiceCard service={service} />
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Featured Products
            </h2>
            <div className="w-20 h-1 bg-blue-700 mx-auto mb-6" />
            <p className="text-gray-600 max-w-2xl mx-auto">
              High-quality products for reliable performance
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredProducts.map((product, index) => (
              <AnimatedSection key={index} delay={index * 0.1}>
                <div className="group relative h-64 overflow-hidden rounded-xl shadow-lg">
                  <div className="absolute inset-0 bg-gray-300 flex items-center justify-center">
                    {product.image.startsWith('/') ? (
                      <img 
                        src={product.image} 
                        alt={product.name}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    ) : (
                      <span className="text-gray-500">Product Image</span>
                    )}
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex items-end p-6">
                    <div>
                      <h3 className="text-xl font-bold text-white">{product.name}</h3>
                      <p className="text-gray-200">{product.description}</p>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Projects */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Recent Projects
            </h2>
            <div className="w-20 h-1 bg-blue-700 mx-auto mb-6" />
            <p className="text-gray-600 max-w-2xl mx-auto">
              Our latest work for satisfied clients
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {recentProjects.map((project, index) => (
              <AnimatedSection key={index} delay={index * 0.1}>
                <ProjectCard project={project} />
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Features Carousel */}
      <section className="py-20 bg-blue-800 text-white">
        <div className="container mx-auto px-4">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Why Choose Milkyway
            </h2>
            <div className="w-20 h-1 bg-white mx-auto mb-6" />
          </AnimatedSection>

          <div className="max-w-4xl mx-auto">
            <div className="relative h-40">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: activeFeature === index ? 1 : 0 }}
                  className="absolute inset-0 flex items-center justify-center"
                >
                  <p className="text-2xl md:text-3xl font-medium text-center px-4">
                    {feature}
                  </p>
                </motion.div>
              ))}
            </div>

            <div className="flex justify-center mt-8 space-x-2">
              {features.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveFeature(index)}
                  className={`w-3 h-3 rounded-full transition-all ${
                    activeFeature === index
                      ? "bg-white w-6"
                      : "bg-white/50 hover:bg-white/70"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;