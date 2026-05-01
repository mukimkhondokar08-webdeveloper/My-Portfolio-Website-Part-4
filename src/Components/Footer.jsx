import React from 'react';
import { motion } from 'framer-motion';
import { FaFacebookF, FaTwitter, FaDribbble, FaBehance, FaHeart, FaGithub } from 'react-icons/fa';
import { HiArrowRight } from 'react-icons/hi';
import { BiLogoGmail } from 'react-icons/bi';

const Footer = () => {
  // Animation Variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.3 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <footer className="bg-[#04091e] py-24 px-6 md:px-12 lg:px-24 text-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8"
        >
          
          {/* Column 1: About Me */}
          <motion.div variants={itemVariants} className="lg:col-span-1">
            <h4 className="text-lg font-bold mb-8 tracking-wider">About Me</h4>
            <p className="text-gray-400 text-[14px] leading-relaxed mb-8">
              We have tested a number of registry fix and clean utilities and present our top 3 list on our site for your convenience.
            </p>
            <p className="text-gray-400 text-[14px]">
              Copyright ©2026 All rights reserved | This template is made with 
              <FaHeart className="inline-block mx-1 text-indigo-500 text-xs" /> 
              by <span className="text-indigo-500 cursor-pointer hover:underline">Colorlib</span>
            </p>
          </motion.div>

          {/* Spacer Column for matching visual layout */}
          <div className="hidden lg:block lg:col-span-1"></div>

          {/* Column 2: Newsletter */}
          <motion.div variants={itemVariants} className="lg:col-span-1">
            <h4 className="text-lg font-bold mb-8 tracking-wider">Newsletter</h4>
            <p className="text-gray-400 text-[14px] mb-8">
              Stay updated with our latest trends
            </p>
            
            <div className="flex w-full group">
              <input 
                type="email" 
                placeholder="Enter Email Address"
                className="w-full bg-white text-gray-800 px-4 py-3 outline-none text-sm placeholder:text-gray-400"
              />
              <button className="bg-gradient-to-r from-[#8490ff] to-[#62bdfc] px-4 py-3 transition-transform hover:brightness-110 active:scale-95">
                <HiArrowRight className="text-white text-xl" />
              </button>
            </div>
          </motion.div>

          {/* Column 3: Follow Me */}
          <motion.div variants={itemVariants} className="lg:col-span-1">
            <h4 className="text-lg font-bold mb-8 tracking-wider">Follow Me</h4>
            <p className="text-gray-400 text-[14px] mb-8">
              Let us be social
            </p>
            <div className="flex items-center gap-6">
              <SocialIcon icon={<FaFacebookF />} href="https://www.facebook.com/MukimAhmedSazzad/" label="Facebook" />
              <SocialIcon icon={<FaGithub  />} href="https://github.com/mukimkhondokar08-webdeveloper" label="GitHub" />
              <SocialIcon icon={<BiLogoGmail  />} href="mailto:mukimsazzad@gmail.com" label="Email" />
            </div>
          </motion.div>

        </motion.div>
      </div>
    </footer>
  );
};

// Helper Component for Social Icons
const SocialIcon = ({ icon, href = '#', label = '' }) => (
  <motion.a
    href={href}
    target={href && href !== '#' ? '_blank' : undefined}
    rel={href && href !== '#' ? 'noopener noreferrer' : undefined}
    aria-label={label}
    whileHover={{ y: -3 }}
    className="text-white hover:text-indigo-400 transition-colors duration-300 text-[15px]"
  >
    {icon}
  </motion.a>
);

export default Footer;