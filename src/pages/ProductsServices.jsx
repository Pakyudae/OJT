import { useState } from "react";
import AnimatedSection from "../components/AnimatedSection";
import ServiceCard from "../components/ServiceCard";

const services = [
  {
    title: "Electrical Control Systems",
    description:
      "Design, installation, and maintenance of advanced electrical control systems for industrial and commercial applications.",
    icon: "⚡",
    features: [
      "PLC programming",
      "SCADA systems",
      "Motor control centers",
      "Process automation",
    ],
  },
  {
    title: "Power Distribution",
    description:
      "Comprehensive power distribution solutions including panel building, switchgear, and transformer installations.",
    icon: "🔌",
    features: [
      "Main distribution panels",
      "Substation design",
      "Emergency power systems",
      "Load balancing",
    ],
  },
  {
    title: "Energy Management",
    description:
      "Smart energy solutions to monitor, control, and optimize your power consumption.",
    icon: "🌱",
    features: [
      "Energy audits",
      "Power factor correction",
      "Renewable integration",
      "Demand management",
    ],
  },
  {
    title: "Maintenance Services",
    description:
      "Preventive and corrective maintenance programs to ensure your systems operate at peak efficiency.",
    icon: "🛠️",
    features: [
      "Thermal imaging",
      "Predictive maintenance",
      "System testing",
      "24/7 support",
    ],
  },
];

const products = [
  {
    name: "Smart Power Panels",
    category: "Distribution",
    description:
      "Intelligent power distribution panels with remote monitoring capabilities",
  },
  {
    name: "Industrial PLCs",
    category: "Control",
    description:
      "Rugged programmable logic controllers for harsh industrial environments",
  },
  {
    name: "Energy Monitors",
    category: "Management",
    description: "Real-time energy consumption tracking and analytics",
  },
  {
    name: "Power Quality Analyzers",
    category: "Diagnostics",
    description: "Advanced tools for identifying power quality issues",
  },
];

export default function ProductsServices() {
  const [activeTab, setActiveTab] = useState("services");

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative py-32 bg-gray-900 text-white">
        <div className="absolute inset-0 bg-black/50" />
        <div className="container mx-auto px-4 relative z-10">
          <AnimatedSection>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Products & Services
            </h1>
            <p className="text-xl max-w-3xl">
              Comprehensive solutions tailored to your electrical control and
              power needs
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Tabs */}
      <section className="py-12 bg-white sticky top-20 z-10 shadow-sm">
        <div className="container mx-auto px-4">
          <div className="flex justify-center">
            <div className="inline-flex rounded-lg bg-gray-100 p-1">
              <button
                onClick={() => setActiveTab("services")}
                className={`px-6 py-2 rounded-md font-medium transition-colors ${
                  activeTab === "services"
                    ? "bg-blue-700 text-white"
                    : "text-gray-700 hover:bg-gray-200"
                }`}
              >
                Services
              </button>
              <button
                onClick={() => setActiveTab("products")}
                className={`px-6 py-2 rounded-md font-medium transition-colors ${
                  activeTab === "products"
                    ? "bg-blue-700 text-white"
                    : "text-gray-700 hover:bg-gray-200"
                }`}
              >
                Products
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          {activeTab === "services" && (
            <div>
              <AnimatedSection className="text-center mb-16">
                <h2 className="text-3xl font-bold text-gray-800 mb-4">
                  Our Services
                </h2>
                <div className="w-20 h-1 bg-blue-700 mx-auto mb-6" />
                <p className="text-gray-600 max-w-2xl mx-auto">
                  Professional services delivered by certified experts
                </p>
              </AnimatedSection>

              <div className="grid md:grid-cols-2 gap-8">
                {services.map((service, index) => (
                  <AnimatedSection key={index} delay={index * 0.1}>
                    <ServiceCard service={service} />
                  </AnimatedSection>
                ))}
              </div>
            </div>
          )}

          {activeTab === "products" && (
            <div>
              <AnimatedSection className="text-center mb-16">
                <h2 className="text-3xl font-bold text-gray-800 mb-4">
                  Our Products
                </h2>
                <div className="w-20 h-1 bg-blue-700 mx-auto mb-6" />
                <p className="text-gray-600 max-w-2xl mx-auto">
                  High-quality products designed for performance and reliability
                </p>
              </AnimatedSection>

              <div className="grid md:grid-cols-2 gap-8">
                {products.map((product, index) => (
                  <AnimatedSection
                    key={index}
                    delay={index * 0.1}
                    className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow"
                  >
                    <div className="flex items-start">
                      <div className="bg-blue-100 text-blue-700 p-3 rounded-lg mr-4">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-6 w-6"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z"
                          />
                        </svg>
                      </div>
                      <div>
                        <div className="flex items-center mb-1">
                          <h3 className="text-xl font-bold text-gray-800 mr-3">
                            {product.name}
                          </h3>
                          <span className="text-sm bg-blue-100 text-blue-700 px-2 py-1 rounded-full">
                            {product.category}
                          </span>
                        </div>
                        <p className="text-gray-700">{product.description}</p>
                        <button className="mt-4 text-blue-700 font-medium hover:text-blue-900 transition-colors">
                          View Specifications →
                        </button>
                      </div>
                    </div>
                  </AnimatedSection>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}