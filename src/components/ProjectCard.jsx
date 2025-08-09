import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function ProjectCard({ project }) {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow"
    >
      <div className="relative h-48 bg-gray-300 overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center text-gray-500">
          Project Image
        </div>
      </div>
      <div className="p-6">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-bold text-gray-800">{project.title}</h3>
          <span className="bg-blue-100 text-blue-700 text-xs px-2 py-1 rounded-full">
            {project.year}
          </span>
        </div>
        <p className="text-gray-600 mb-3">{project.client}</p>
        <p className="text-gray-700 mb-4">{project.description}</p>
        <div className="flex flex-wrap gap-2 mb-4">
          {project.categories.map((category, index) => (
            <span
              key={index}
              className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded-full"
            >
              {category}
            </span>
          ))}
        </div>
        <Link
          to="#"
          className="inline-flex items-center text-blue-700 font-medium hover:text-blue-900 transition-colors"
        >
          View Case Study
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-4 w-4 ml-1"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M14 5l7 7m0 0l-7 7m7-7H3"
            />
          </svg>
        </Link>
      </div>
    </motion.div>
  );
}