import { motion } from "framer-motion";

export default function TeamMemberCard({ member, onClick }) {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow cursor-pointer"
      onClick={onClick}
    >
      <div className="aspect-square bg-gray-300 relative overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center text-gray-500">
          {member.name}
        </div>
      </div>
      <div className="p-4">
        <h3 className="font-bold text-gray-800">{member.name}</h3>
        <p className="text-blue-700 text-sm">{member.position}</p>
        <p className="text-gray-600 text-xs mt-1">{member.department}</p>
      </div>
    </motion.div>
  );
}