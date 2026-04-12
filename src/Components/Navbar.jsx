import React, { useState } from 'react';
import { HiMenuAlt3, HiX } from 'react-icons/hi';
import { IoIosArrowDown } from 'react-icons/io';
import { SiOctave } from 'react-icons/si'; // Similar looking logo icon
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'HOME', href: '#', active: true },
    { name: 'ABOUT', href: '/about' },
    { name: 'SERVICES', href: '/services' },
    { name: 'BLOG', href: '/blog', hasDropdown: false },
    { name: 'CONTACT', href: '/contact' },
  ];

  return (
    <section id='navbar' className="w-full bg-white border-t border-gray-100 shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Logo Section */}
          <Link to="/" className="flex-shrink-0 flex items-center gap-2 cursor-pointer">
            <div className="relative">
               <SiOctave className="text-3xl text-blue-400 rotate-45" />
            </div>
            <span className="text-2xl font-bold text-gray-900 tracking-tight">
              Mukim Khondokar
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`flex items-center gap-1 text-[13px] font-bold tracking-wider transition-colors duration-300 ${
                  link.active ? 'text-indigo-500' : 'text-gray-800 hover:text-indigo-500'
                }`}
              >
                {link.name}
                {link.hasDropdown && <IoIosArrowDown className="text-xs" />}
              </a>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-800 focus:outline-none p-2"
            >
              {isOpen ? <HiX size={28} /> : <HiMenuAlt3 size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-t border-gray-100 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-1">
              {navLinks.map((link) => (
                <motion.a
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  key={link.name}
                  href={link.href}
                  className={`block px-3 py-3 text-base font-bold tracking-widest ${
                    link.active ? 'text-indigo-500' : 'text-gray-800'
                  }`}
                  onClick={() => setIsOpen(false)}
                >
                  <div className="flex justify-between items-center">
                    {link.name}
                    {link.hasDropdown && <IoIosArrowDown />}
                  </div>
                </motion.a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Navbar;