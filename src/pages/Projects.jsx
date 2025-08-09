import { useState } from "react";
import AnimatedSection from "../components/AnimatedSection";
import ProjectCard from "../components/ProjectCard";

const projects = [
  {
    title: "City Power Grid Upgrade",
    client: "Metro City Council",
    year: "2023",
    description:
      "Complete upgrade of the city's aging power infrastructure to improve reliability and capacity",
    image: "project1.jpg",
    categories: ["Power Distribution", "Infrastructure"],
  },
  {
    title: "Industrial Plant Automation",
    client: "Manufacturing Corp",
    year: "2022",
    description:
      "Implementation of full automation control systems for a large-scale manufacturing plant",
    image: "project2.jpg",
    categories: ["Control Systems", "Automation"],
  },
  {
    title: "Commercial Tower Wiring",
    client: "Skyline Developers",
    year: "2022",
    description:
      "Electrical wiring and power distribution for a 50-story commercial tower in downtown",
    image: "project3.jpg",
    categories: ["Commercial", "Wiring"],
  },
  {
    title: "Hospital Backup Power",
    client: "City General Hospital",
    year: "2021",
    description:
      "Installation of redundant power systems to ensure uninterrupted operation of critical medical equipment",
    image: "project4.jpg",
    categories: ["Emergency Power", "Healthcare"],
  },
  {
    title: "Renewable Energy Integration",
    client: "Green Energy Co",
    year: "2021",
    description:
      "Integration of solar power systems with existing grid infrastructure for a mixed-use development",
    image: "project5.jpg",
    categories: ["Renewables", "Energy Management"],
  },
  {
    title: "Data Center Power",
    client: "Tech Solutions Inc",
    year: "2020",
    description:
      "Design and implementation of ultra-reliable power distribution for a Tier IV data center",
    image: "project6.jpg",
    categories: ["Data Centers", "Critical Power"],
  },
];

const categories = [
  "All Projects",
  "Power Distribution",
  "Control Systems",
  "Commercial",
  "Industrial",
  "Renewables",
];

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState("All Projects");

  const filteredProjects =
    selectedCategory === "All Projects"
      ? projects
      : projects.filter((project) =>
          project.categories.includes(selectedCategory)
        );

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative py-32 bg-gray-900 text-white">
        <div className="absolute inset-0 bg-black/50" />
        <div className="container mx-auto px-4 relative z-10">
          <AnimatedSection>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">Our Projects</h1>
            <p className="text-xl max-w-3xl">
              Explore our portfolio of completed electrical control and power
              projects
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-12 bg-white sticky top-20 z-10 shadow-sm">
        <div className="container mx-auto px-4">
          <div className="flex overflow-x-auto pb-2 scrollbar-hide">
            <div className="flex space-x-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`whitespace-nowrap px-4 py-2 rounded-full font-medium transition-colors ${
                    selectedCategory === category
                      ? "bg-blue-700 text-white"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <AnimatedSection className="mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-2">
              {selectedCategory === "All Projects"
                ? "All Projects"
                : `${selectedCategory} Projects`}
            </h2>
            <p className="text-gray-600">
              Showing {filteredProjects.length} project
              {filteredProjects.length !== 1 ? "s" : ""}
            </p>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <AnimatedSection key={index} delay={Math.floor(index / 3) * 0.1}>
                <ProjectCard project={project} />
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}