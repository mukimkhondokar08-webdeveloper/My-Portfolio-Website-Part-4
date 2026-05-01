import React from 'react';
import { motion } from 'framer-motion';
import { FiArrowRight } from 'react-icons/fi';
import mukim from '../Images/mukim.png';
const Myself = () => {
  return (
    <div className="font-sans text-gray-800 bg-white min-h-screen">
      
      {/* 1. Header Section with Gradient */}
      <section className="relative h-[300px] flex flex-col items-center justify-center bg-gradient-to-r from-[#9080ff] via-[#7da0ff] to-[#60c0ff] text-white">
        <motion.h1 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold mb-4"
        >
          About Me
        </motion.h1>
        
        {/* Breadcrumbs */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="flex items-center gap-2 text-sm md:text-base font-medium"
        >
          <span className="hover:text-gray-200 cursor-pointer transition-colors">Home</span>
          <FiArrowRight />
          <span className="hover:text-gray-200 cursor-pointer transition-colors">About Me</span>
        </motion.div>
      </section>

      {/* 2. Personal Details Section */}
      <div className="max-w-7xl mx-auto px-6 py-16 md:py-24">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-20">
          
          {/* Left: Image Container */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-md lg:max-w-lg">
              <img 
                src={mukim}
                alt="Personal Portrait" 
                loading="lazy"
                className="w-full h-auto object-cover rounded-lg"
              />
            </div>
          </motion.div>

          {/* Right: Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2 text-left"
          >
            <span className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-2 block">
              ABOUT ME
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#222] mb-6 tracking-tight">
              PERSONAL DETAILS
            </h2>
            <p className="text-gray-500 text-sm md:text-base leading-relaxed mb-8 max-w-xl">
              It won’t be a bigger problem to find one video game lover in your neighbor. Since the introduction of Virtual Game, it has been achieving great heights so far as its popularity and technological advancement are concerned. The history of video game is as interesting as a fairy tale.
            </p>
            
            <p className="text-gray-500 text-sm md:text-base leading-relaxed mb-8 max-w-xl">
              The quality of today’s video game was not at all there when video game first conceptualized and played ever. During the formulative years, video games were created by using various interactive electronic devices with various display formats. The first ever video game was designed in 1947 by Thomas T. Goldsmith Jr.
            </p>

            <p className="text-gray-500 text-sm md:text-base leading-relaxed mb-8 max-w-xl">
              The first video game was created in 1972 by Nolan Bushnell and Ted Dabney, and it was called Pong. Since then, the video game industry has grown exponentially, with new technologies and innovations constantly pushing the boundaries of what is possible.
            </p>
           
          </motion.div>
        </div>

        {/* 3. Bottom Description Section */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-16 md:mt-24 space-y-6 text-gray-500 text-sm md:text-base leading-relaxed"
        >
          <p>
            It won’t be a bigger problem to find one video game lover in your neighbor. Since the introduction of Virtual Game, it has been achieving great heights so far as its popularity and technological advancement are concerned. The history of video game is as interesting as a fairy tale.
          </p>
          <p>
            The quality of today’s video game was not at all there when video game first conceptualized and played ever. During the formulative years, video games were created by using various interactive electronic devices with various display formats. The first ever video game was designed in 1947 by Thomas T. Goldsmith Jr.
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default Myself;