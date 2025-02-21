import React from "react";
import { FaFacebook, FaTwitter, FaLinkedin, FaInstagram } from "react-icons/fa";

const Footer1 = () => {
  return (
    <footer className="bg-gradient-to-r from-blue-950 via-gray-900 to-black text-gray-200">
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 text-center sm:text-left">
        {/* Contact */}

       

        <div>
          <h3 className="text-xl font-bold mb-4 border-b-2 border-gray-500 inline-block">Contact Us</h3>
          <ul className="space-y-3">
            <li>
              <span className="font-semibold">Phone:</span>
              <p className="text-sm">+91 9811190969</p>
            </li>
            <li>
              <span className="font-semibold">Email:</span>
              <p className="text-sm">info@kolvinmspl.com</p>
            </li>
          </ul>
        </div>
  
        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-bold mb-4 border-b-2 border-gray-500 inline-block">Quick Links</h3>
          <ul className="space-y-3">
            {["Services", "IT Services", "Skill Development Services", "GEM Services", "Career"].map((item, index) => (
              <li key={index}>
                <a href="#" className="hover:text-blue-400 transition duration-200">{item}</a>
              </li>
            ))}
          </ul>
        </div>

        {/* Social Links */}
        <div>
          <h3 className="text-xl font-bold mb-4 border-b-2 border-gray-500 inline-block">Connect with Us</h3>
          <ul className="space-y-3">
            {[
              { name: "Facebook", icon: <FaFacebook />, link: "#" },
              { name: "Twitter", icon: <FaTwitter />, link: "#" },
              { name: "LinkedIn", icon: <FaLinkedin />, link: "https://www.linkedin.com/company/kolvin-management-solutions-pvt-ltd/" },
              { name: "Instagram", icon: <FaInstagram />, link: "#" }
            ].map((social, index) => (
              <li key={index}>
                <a href={social.link} className="flex items-center justify-center sm:justify-start space-x-2 hover:text-blue-400 transition duration-200">
                  {social.icon} <span>{social.name}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="border-t border-gray-600 py-6">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center text-center md:text-left">
          <p className="text-gray-400 text-sm">&copy; {new Date().getFullYear()} Kolvin Management Solutions Private Limited. All rights reserved.</p>
          <p className="text-gray-400 text-sm mt-2 md:mt-0">
            Office Address: 221- Second floor, G-Block, Sector-63, Noida, Uttar Pradesh
          </p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            {[FaFacebook, FaTwitter, FaLinkedin, FaInstagram].map((Icon, index) => (
              <a key={index} href="#" className="hover:text-blue-400 transition duration-200">
                <Icon size={20} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer1;
