import React from 'react';
import { motion } from 'framer-motion';
import mukim from '../Images/sazzad2.png'; // Replace with your local asset
import { Link } from 'react-router-dom';
const AboutMe = () => {
  // Animation variants for smooth scroll reveal
  const fadeInRight = {
    hidden: { opacity: 0, x: -50 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  const fadeInLeft = {
    hidden: { opacity: 0, x: 50 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: "easeOut", staggerChildren: 0.2 } }
  };

  const itemFade = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <section id='about' className="py-20 px-6 md:px-12 lg:px-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12 lg:gap-24">
        
        {/* Left Side: Image with Soft Shadow/Glow */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeInRight}
          className="w-full lg:w-1/2 flex justify-center lg:justify-end"
        >
          <div className="relative group">
            {/* The soft blue glow/shadow behind the image as seen in the design */}
            <div className="absolute inset-0 bg-blue-100/50 blur-3xl rounded-full scale-75 group-hover:scale-90 transition-transform duration-500"></div>
            
            <img 
              src={mukim} // Replace with your local asset
              alt="Personal Details"
              loading="lazy"
              className="relative z-10 w-[320px] md:w-[450px] object-contain"
            />
          </div>
        </motion.div>

        {/* Right Side: Content */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeInLeft}
          className="w-full lg:w-1/2 text-center lg:text-left"
        >
          <motion.span 
            variants={itemFade}
            className="text-[13px] font-medium tracking-[2px] text-gray-800 uppercase"
          >
            About Me
          </motion.span>
          
          <motion.h2 
            variants={itemFade}
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mt-3 mb-6 tracking-tight uppercase"
          >
            Personal Details
          </motion.h2>
          
          <motion.p 
            variants={itemFade}
            className="text-gray-500 text-[15px] md:text-base leading-[1.8] mb-10 max-w-xl mx-auto lg:mx-0"
          >
            I am a passionate and dedicated web developer with a strong foundation in both frontend and backend technologies. With a keen eye for design and a commitment to writing clean, efficient code, I strive to create seamless and engaging user experiences. My journey in web development has been fueled by a love for problem-solving and a desire to continuously learn and grow in this ever-evolving field.
          </motion.p>
          
          <motion.div variants={itemFade}>
            <Link to="/about" className="px-10 py-4 bg-gradient-to-r from-[#8490ff] to-[#62bdfc] text-white font-bold text-[13px] rounded-sm shadow-xl shadow-blue-200/50 hover:shadow-blue-300/80 transition-all duration-300 uppercase tracking-widest">
              View Full Details
            </Link>
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
};

export default AboutMe;