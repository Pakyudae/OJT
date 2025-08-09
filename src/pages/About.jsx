import AnimatedSection from "../components/AnimatedSection";
import AboutImage from "../assets/images/about.jpg";

export default function About() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative py-32 bg-gray-900 text-white">
        <div className="absolute inset-0 bg-black/50" />
        <div className="container mx-auto px-4 relative z-10">
          <AnimatedSection>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">About Us</h1>
            <p className="text-xl max-w-3xl">
              Learn about our journey, mission, and the capabilities that make us
              a leader in electrical control and power services
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <AnimatedSection className="md:w-1/2">
              <img
                src={AboutImage}
                alt="Our team working"
                className="rounded-xl shadow-xl w-full"
              />
            </AnimatedSection>
            <AnimatedSection delay={0.2} className="md:w-1/2">
              <h2 className="text-3xl font-bold text-gray-800 mb-6">
                Our Story
              </h2>
              <div className="space-y-4 text-gray-700">
                <p>
                  Founded in 2008, Milkyway Control and Power Services began as a
                  small team of electrical engineers with a vision to transform
                  power distribution and control systems.
                </p>
                <p>
                  Over the past 15 years, we've grown into a trusted name in the
                  industry, serving clients across multiple sectors with
                  innovative and reliable solutions.
                </p>
                <p>
                  Our commitment to quality and customer satisfaction has been
                  the driving force behind our success and expansion.
                </p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              Mission & Vision
            </h2>
            <div className="w-20 h-1 bg-blue-700 mx-auto" />
          </AnimatedSection>

          <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
            <AnimatedSection
              delay={0.1}
              className="bg-white p-8 rounded-xl shadow-lg"
            >
              <div className="text-blue-700 text-5xl mb-4">🎯</div>
              <h3 className="text-xl font-bold text-gray-800 mb-4">Our Mission</h3>
              <p className="text-gray-700">
                To deliver innovative, reliable, and sustainable electrical
                control and power solutions that exceed our clients' expectations
                while maintaining the highest standards of safety and quality.
              </p>
            </AnimatedSection>

            <AnimatedSection
              delay={0.2}
              className="bg-white p-8 rounded-xl shadow-lg"
            >
              <div className="text-blue-700 text-5xl mb-4">👁️</div>
              <h3 className="text-xl font-bold text-gray-800 mb-4">Our Vision</h3>
              <p className="text-gray-700">
                To be the leading provider of electrical control and power
                services, recognized for our technical excellence, customer
                focus, and commitment to advancing sustainable energy solutions.
              </p>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              Our Capabilities
            </h2>
            <div className="w-20 h-1 bg-blue-700 mx-auto mb-6" />
          </AnimatedSection>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              "Advanced electrical system design and engineering",
              "Comprehensive project management",
              "24/7 emergency support services",
              "Customized solutions for unique requirements",
              "Energy efficiency consulting",
              "Regulatory compliance expertise",
            ].map((capability, index) => (
              <AnimatedSection
                key={index}
                delay={index * 0.1}
                className="flex items-start"
              >
                <div className="bg-blue-100 text-blue-700 p-2 rounded-full mr-4 mt-1">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <p className="text-gray-700 flex-1">{capability}</p>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}