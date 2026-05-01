import React from 'react';
import { motion } from 'framer-motion';
import mukim from '../Images/sazzad2.png'; // Placeholder image that mimics the style of the original
const Banner = () => {
  // Animation variants
  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  const imageAnimation = {
    hidden: { opacity: 0, x: 50 },
    visible: { opacity: 1, x: 0, transition: { duration: 1, delay: 0.2 } }
  };

  return (
    <section id='banner' className="relative w-full min-h-[90vh] bg-[#f9f9ff] overflow-hidden flex items-center">
      {/* Background Decorative Dots (Responsive) */}
      <div className="absolute top-20 right-20 opacity-20 hidden md:block">
        <div className="grid grid-cols-5 gap-4">
          {[...Array(20)].map((_, i) => (
            <div key={i} className="w-2 h-2 bg-blue-500 rounded-full"></div>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20 w-full py-12 md:py-0">
        <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-12">
          
          {/* Left Content Side */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="w-full lg:w-1/2 text-center lg:text-left"
          >
            <motion.h5 
              variants={fadeInUp}
              className="text-[14px] font-medium tracking-[2px] text-[#222] mb-4 uppercase"
            >
              This is me
            </motion.h5>
            
            <motion.h1 
              variants={fadeInUp}
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#222] mb-6 tracking-tight"
            >
            MUKIM KHONDOKAR
            </motion.h1>
            
            <motion.p 
              variants={fadeInUp}
              className="text-[#777] text-base md:text-lg leading-relaxed mb-8 max-w-lg mx-auto lg:mx-0"
            >
              I am a passionate web developer with a knack for creating stunning and responsive websites. With expertise in React, Tailwind CSS, and modern web technologies, I bring ideas to life with clean code and innovative design.
            </motion.p>
            
            <motion.div variants={fadeInUp}>
              <a href="https://flowcv.com/resume/hlv2tpw7e69u" target="_blank" rel="noopener noreferrer" className="group relative px-8 py-3 bg-gradient-to-r from-[#8490ff] to-[#62bdfc] text-white font-semibold text-sm rounded-sm shadow-lg hover:shadow-blue-300/50 transition-all duration-300 uppercase tracking-wider">
               Download CV
              </a>
            </motion.div>
          </motion.div>

          {/* Right Image Side */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={imageAnimation}
            className="w-full lg:w-1/2 flex justify-center lg:justify-end relative"
          >
            {/* The Blue Frame Behind Image */}
            <div className="relative">
              <div className="absolute -left-6 -top-6 w-full h-full border-[15px] border-blue-400/30 rounded-sm z-0 hidden sm:block"></div>
              
              {/* Main Image */}
              <div className="relative z-10">
                <img 
                  src={mukim} // Placeholder that mimics the style
                  alt="Profile photo of Mukim Khondokar"
                  loading="lazy"
                  className="w-[300px] md:w-[450px] lg:w-[500px] object-cover"
                />
                
                {/* Floating Dots on Image */}
                <div className="absolute top-10 left-10 space-y-4 z-20">
                    <div className="w-3 h-3 bg-blue-400 rounded-full animate-pulse"></div>
                    <div className="w-2 h-2 bg-indigo-400 rounded-full translate-x-10"></div>
                    <div className="w-4 h-4 bg-blue-300 rounded-full -translate-x-5"></div>
                </div>
              </div>

              {/* Decorative Blue Box behind */}
              <div className="absolute -right-4 -bottom-4 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl -z-10"></div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Banner;