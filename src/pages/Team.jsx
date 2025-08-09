import { useState } from "react";
import AnimatedSection from "../components/AnimatedSection";
import TeamMemberCard from "../components/TeamMemberCard";
import JohnSmithImage from '../assets/images/team/executives/john-smith-ceo.jpg';

// Sample team data - in a real app this would come from an API or CMS
const teamMembers = [
  {
    id: 1,
    name: "John Smith",
    position: "CEO & Founder",
    department: "Executive",
    image: "/images/team/john-smith-ceo.jpg",
    bio: "With over 25 years in the electrical industry, John founded Milkyway with a vision for innovative power solutions.",
  },
  {
    id: 2,
    name: "Sarah Johnson",
    position: "Chief Engineer",
    department: "Engineering",
    image: "/images/team/john-smith-ceo.jpg",
    bio: "Sarah leads our engineering team with expertise in control systems and power distribution.",
  },
  // Add more team members (30+ as specified)
  // ...
];

const departments = [
  "All Departments",
  "Executive",
  "Engineering",
  "Operations",
  "Field Services",
  "Sales",
  "Support",
];

export default function Team() {
  const [selectedDepartment, setSelectedDepartment] = useState("All Departments");
  const [selectedMember, setSelectedMember] = useState(null);

  const filteredMembers =
    selectedDepartment === "All Departments"
      ? teamMembers
      : teamMembers.filter((member) => member.department === selectedDepartment);

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative py-32 bg-gray-900 text-white">
        <div className="absolute inset-0 bg-black/50" />
        <div className="container mx-auto px-4 relative z-10">
          <AnimatedSection>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">Our Team</h1>
            <p className="text-xl max-w-3xl">
              Meet the talented professionals powering Milkyway's success
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Department Filter */}
      <section className="py-12 bg-white sticky top-20 z-10 shadow-sm">
        <div className="container mx-auto px-4">
          <div className="flex overflow-x-auto pb-2 scrollbar-hide">
            <div className="flex space-x-2">
              {departments.map((department) => (
                <button
                  key={department}
                  onClick={() => setSelectedDepartment(department)}
                  className={`whitespace-nowrap px-4 py-2 rounded-full font-medium transition-colors ${
                    selectedDepartment === department
                      ? "bg-blue-700 text-white"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  {department}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <AnimatedSection className="mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-2">
              {selectedDepartment === "All Departments"
                ? "All Team Members"
                : `${selectedDepartment} Team`}
            </h2>
            <p className="text-gray-600">
              {filteredMembers.length} team member
              {filteredMembers.length !== 1 ? "s" : ""}
            </p>
          </AnimatedSection>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredMembers.map((member, index) => (
              <AnimatedSection key={member.id} delay={Math.floor(index / 4) * 0.1}>
                <TeamMemberCard
                  member={member}
                  onClick={() => setSelectedMember(member)}
                />
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Member Modal */}
      {selectedMember && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="relative">
              <button
                onClick={() => setSelectedMember(null)}
                className="absolute top-4 right-4 bg-gray-100 hover:bg-gray-200 p-2 rounded-full transition-colors"
              >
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
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
              <div className="p-8">
                <div className="flex flex-col md:flex-row gap-8">
                  <div className="w-full md:w-1/3">
                    <div className="aspect-square bg-gray-200 rounded-xl overflow-hidden">
                      <img
                        src={`/images/${selectedMember.image}`}
                        alt={selectedMember.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                  <div className="w-full md:w-2/3">
                    <h3 className="text-2xl font-bold text-gray-800">
                      {selectedMember.name}
                    </h3>
                    <p className="text-blue-700 font-medium mb-4">
                      {selectedMember.position}
                    </p>
                    <p className="text-gray-700 mb-4">
                      {selectedMember.bio}
                    </p>
                    <div className="flex space-x-4">
                      <button className="bg-blue-700 hover:bg-blue-800 text-white px-4 py-2 rounded-lg transition-colors">
                        Contact
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}