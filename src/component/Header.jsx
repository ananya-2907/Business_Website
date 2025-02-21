import React, { useState } from 'react';
import { motion, useSpring, useScroll } from "framer-motion";

const Navbar = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <>
      <nav className="bg-white text-black fixed w-full top-0 left-0 z-50 shadow-md">
        <div className="container mx-auto flex items-center justify-between h-20 py-4 px-6 md:px-10 relative">
          {/* Logo */}
          <div className="w-28 h-20  flex items-center">
            <img src="/logo.png" alt="Logo" className="h-full w-auto object-contain" />
          </div>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex space-x-8">
            <a href="/" className="hover:text-red-600 hover:border-b-4 hover:border-blue-800">Home</a>
            <a href="/about" className="hover:text-red-600 hover:border-b-4 hover:border-blue-800">About</a>
            <div className="relative group">
              <button className="hover:text-red-600 hover:border-b-4 hover:border-blue-800 focus:outline-none">
                Our Services
              </button>
              <div className="absolute z-50 top-8 left-0 w-48 bg-white shadow-md rounded-md border border-gray-200 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <a href="/pms" className="block px-4 py-2 text-sm hover:bg-blue-100">Payroll</a>
                <a href="/skill" className="block px-4 py-2 text-sm hover:bg-blue-100">Skill Development</a>
                <a href="/it_portfolio" className="block px-4 py-2 text-sm hover:bg-blue-100">IT Portfolio</a>
                <a href="/gem" className="block px-4 py-2 text-sm hover:bg-blue-100">Gem Services</a>
              </div>
            </div>
            <a href="/contact" className="hover:text-red-600 hover:border-b-4 hover:border-blue-800">Contact Us</a>
           
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button onClick={toggleMobileMenu} className="focus:outline-none">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
              </svg>
            </button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          id="scroll-indicator"
          style={{
            scaleX,
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 0,
            height: 4,
            originX: 0,
            backgroundColor: "red",
          }}
        />

        {/* Mobile Menu */}
        <div className={`fixed inset-0 bg-white transform ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'} transition-transform duration-300 ease-in-out md:hidden shadow-lg z-40`}> 
          <div className="flex justify-end p-4">
            <button onClick={toggleMobileMenu} className="focus:outline-none">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          <nav className="flex flex-col space-y-4 px-6 py-6">
            <a href="/" className="block px-4 py-2 hover:bg-gray-100">Home</a>
            <a href="/about" className="block px-4 py-2 hover:bg-gray-100">About</a>
            <a href="/pms" className="block px-4 py-2 hover:bg-gray-100">Payroll</a>
            <a href="/skill" className="block px-4 py-2 hover:bg-gray-100">Skill Development</a>
            <a href="/it-portfolio" className="block px-4 py-2 hover:bg-gray-100">IT Portfolio</a>
            <a href="/gem" className="block px-4 py-2 hover:bg-gray-100">Gem Services</a>
            <a href="/contact" className="block px-4 py-2 hover:bg-gray-100">Contact Us</a>
            <a href="/career" className="block px-4 py-2 hover:bg-gray-100">Career</a>
          </nav>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
