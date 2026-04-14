import React, { useState } from 'react';
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from 'framer-motion';
import { Hexagon, Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom'; // Added React Router imports

// Updated to use the actual paths defined in your App.jsx routes
const navItems = [
  { name: 'Home', path: '/home' },
  { name: 'About Us', path: '/about' },
  { name: 'Services', path: '/services' },
  { name: 'Resources', path: '/resources' }, // Ensure you add routes for these in App.jsx if needed
  { name: 'Careers', path: '/careers' },
];

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  const { scrollY } = useScroll();
  const location = useLocation(); // Gets the current active route

  // Detect scroll to trigger the morphing state
  useMotionValueEvent(scrollY, "change", (latest) => {
    if (latest > 50) {
      setIsScrolled(true);
    } else {
      setIsScrolled(false);
    }
  });

  return (
    <>
      <div className="fixed top-0 left-0 right-0 z-50 flex justify-center w-full pointer-events-none">
        <motion.header
          className="pointer-events-auto flex items-center justify-between px-6 py-2.5 overflow-hidden origin-top"
          initial="default"
          animate={isScrolled ? "scrolled" : "default"}
          variants={{
            default: {
              width: "100%",
              borderRadius: "0px",
              marginTop: "0px",
              backgroundColor: "rgba(255, 255, 255, 0)", 
              backdropFilter: "blur(0px)",
              border: "1px solid transparent",
              boxShadow: "none",
            },
            scrolled: {
              width: "80%",
              borderRadius: "9999px",
              marginTop: "20px",
              backgroundColor: "rgba(148, 163, 184, 0.25)", 
              backdropFilter: "blur(16px)",
              border: "1px solid rgba(255, 255, 255, 0.4)",
              boxShadow: "0 10px 40px -10px rgba(0, 0, 0, 0.1)",
            }
          }}
          transition={{
            type: "spring",
            stiffness: 250,
            damping: 30,
            mass: 0.5,
          }}
        >
          {/* Logo Section */}
          <Link to="/home" className="flex items-center gap-2 cursor-pointer">
            <Hexagon className="w-6 h-6 text-[#004787]" fill="currentColor" />
            <span className="text-xl font-bold tracking-tight text-black">Brand</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path; // Determine if item is active based on URL

              return (
                <Link
                  key={item.name}
                  to={item.path}
                  className="relative px-1 py-1.5 cursor-pointer group"
                >
                  <span className={`relative z-10 text-base font-semibold transition-colors duration-300 ${
                    isActive 
                      ? 'text-[#004787]' // Active text matches brand blue
                      : 'text-black hover:text-gray-600'
                  }`}>
                    {item.name}
                  </span>

                  {/* Framer Motion Sliding Underline */}
                  {isActive && (
                    <motion.div
                      layoutId="active-underline"
                      className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#004787] rounded-full"
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* CTA & Mobile Toggle */}
          <div className="flex items-center gap-4">
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="hidden md:block px-6 py-2 text-sm font-bold text-white bg-[#004787] rounded-lg shadow-md hover:bg-blue-900 transition-all"
            >
              Contact Us
            </motion.button>

            {/* Mobile Menu Button */}
            <button
              className="block md:hidden text-black"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </motion.header>
      </div>

      {/* Spacer */}
      <div className="h-[60px] w-full bg-transparent pointer-events-none" />

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="fixed top-20 left-1/2 -translate-x-1/2 w-[90%] bg-white/95 backdrop-blur-xl border border-gray-200 rounded-2xl shadow-2xl z-40 p-6 md:hidden pointer-events-auto"
          >
            <div className="flex flex-col gap-2">
              {navItems.map((item) => {
                const isActive = location.pathname === item.path;
                
                return (
                  <Link
                    key={item.name}
                    to={item.path}
                    onClick={() => setIsMobileMenuOpen(false)} // Close menu on click
                    className={`text-lg font-medium p-3 rounded-lg transition-all ${
                      isActive
                        ? 'bg-blue-50 text-[#004787]' // Soft blue background for active mobile item
                        : 'text-black hover:bg-gray-100'
                    }`}
                  >
                    {item.name}
                  </Link>
                );
              })}
              <hr className="border-gray-200 my-4" />
              <button className="w-full py-3.5 text-base font-bold text-white bg-[#004787] rounded-lg shadow-md hover:bg-blue-900 transition-colors">
                Contact Us
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default Header;