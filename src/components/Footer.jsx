import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Facebook,
  Twitter,
  Linkedin,
  Instagram,
  Phone,
  Mail,
  MapPin,
  Clock,
} from "react-feather";

const footerLinks = [
  {
    title: "Company",
    links: [
      { name: "About Us", path: "/about" },
      { name: "Our Team", path: "/team" },
      { name: "Projects", path: "/projects" },
      { name: "Careers", path: "/careers" },
    ],
  },
  {
    title: "Services",
    links: [
      { name: "Control Systems", path: "/products-services" },
      { name: "Power Distribution", path: "/products-services" },
      { name: "Energy Management", path: "/products-services" },
      { name: "Maintenance", path: "/products-services" },
    ],
  },
  {
    title: "Support",
    links: [
      { name: "Contact Us", path: "/contact" },
      { name: "FAQs", path: "/faqs" },
      { name: "Documentation", path: "/docs" },
      { name: "Emergency Support", path: "/emergency" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Logo and Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="lg:col-span-1"
          >
            <div className="flex items-center mb-6">
              <div className="w-10 h-10 bg-blue-700 rounded-full flex items-center justify-center mr-2">
                <span className="text-white font-bold text-sm">MCPS</span>
              </div>
              <span className="text-lg font-bold">
                Milkyway Control & Power
              </span>
            </div>
            <p className="text-gray-400 mb-6">
              Innovative electrical control and power solutions for industrial,
              commercial, and residential applications.
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="bg-gray-800 hover:bg-gray-700 p-2 rounded-full transition-colors"
              >
                <Facebook size={18} />
              </a>
              <a
                href="#"
                className="bg-gray-800 hover:bg-gray-700 p-2 rounded-full transition-colors"
              >
                <Twitter size={18} />
              </a>
              <a
                href="#"
                className="bg-gray-800 hover:bg-gray-700 p-2 rounded-full transition-colors"
              >
                <Linkedin size={18} />
              </a>
              <a
                href="#"
                className="bg-gray-800 hover:bg-gray-700 p-2 rounded-full transition-colors"
              >
                <Instagram size={18} />
              </a>
            </div>
          </motion.div>

          {/* Footer Links */}
          {footerLinks.map((section, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="lg:col-span-1"
            >
              <h3 className="text-lg font-bold mb-6">{section.title}</h3>
              <ul className="space-y-3">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <Link
                      to={link.path}
                      className="text-gray-400 hover:text-white transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            viewport={{ once: true }}
            className="lg:col-span-1"
          >
            <h3 className="text-lg font-bold mb-6">Contact Info</h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <Phone className="text-blue-500 mr-3 mt-1" size={18} />
                <div>
                  <p className="text-gray-400">Phone</p>
                  <p>+1 (555) 123-4567</p>
                </div>
              </li>
              <li className="flex items-start">
                <Mail className="text-blue-500 mr-3 mt-1" size={18} />
                <div>
                  <p className="text-gray-400">Email</p>
                  <p>info@milkywaycps.com</p>
                </div>
              </li>
              <li className="flex items-start">
                <MapPin className="text-blue-500 mr-3 mt-1" size={18} />
                <div>
                  <p className="text-gray-400">Address</p>
                  <p>123 Industrial Park Road, Metro City</p>
                </div>
              </li>
              <li className="flex items-start">
                <Clock className="text-blue-500 mr-3 mt-1" size={18} />
                <div>
                  <p className="text-gray-400">Hours</p>
                  <p>Mon-Fri: 8AM - 6PM</p>
                </div>
              </li>
            </ul>
          </motion.div>
        </div>

        {/* Copyright */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          viewport={{ once: true }}
          className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-500"
        >
          <p>
            © {new Date().getFullYear()} Milkyway Control and Power Services.
            All rights reserved.
          </p>
        </motion.div>
      </div>
    </footer>
  );
}