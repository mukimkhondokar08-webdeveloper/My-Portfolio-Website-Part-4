import React from 'react';
import { motion } from 'framer-motion';
import { HiOutlineHome, HiOutlinePhone, HiOutlineMail } from 'react-icons/hi';
import { FaChevronRight } from 'react-icons/fa';
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';

const ContactPage = () => {
  // Animation variants
  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  const staggerContainer = {
    animate: { transition: { staggerChildren: 0.1 } }
  };

  return (
    <>
    <Navbar/>
    
    <div className="min-h-screen bg-white font-sans text-gray-700">
      
      {/* --- HERO SECTION --- */}
      <section className="relative h-[300px] flex flex-col items-center justify-center text-white bg-gradient-to-r from-[#8896ff] to-[#80c1ff]">
        <motion.h1 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl font-bold mb-4"
        >
          Contact Us
        </motion.h1>
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="flex items-center gap-2 text-sm md:text-base font-medium"
        >
          <span>Home</span>
          <FaChevronRight className="text-[10px]" />
          <span className="opacity-80">Contact Us</span>
        </motion.div>
      </section>

      {/* --- MAP SECTION --- */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <motion.div 
          {...fadeInUp}
          className="w-full h-[400px] bg-[#ebebeb] rounded-sm overflow-hidden flex flex-col items-center justify-center text-center px-4"
        >
          {/* Replicating the "Google Maps Error" look from image or a real iframe */}
          <div className="bg-gray-500 text-white rounded-full p-3 mb-4">
            <span className="text-2xl font-bold">!</span>
          </div>
          <h2 className="text-xl font-semibold text-gray-800">Oops! Something went wrong.</h2>
          <p className="text-sm text-gray-600 mt-2 max-w-md">
            This page didn't load Google Maps correctly. See the JavaScript console for technical details.
          </p>
        </motion.div>
      </section>

      {/* --- CONTACT FORM & INFO SECTION --- */}
      <section className="max-w-7xl mx-auto px-6 pb-24">
        <motion.div 
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12"
        >
          
          {/* Left: Contact Info */}
          <div className="lg:col-span-4 space-y-10">
            <motion.div variants={fadeInUp} className="flex gap-5">
              <div className="text-[#8896ff] text-3xl">
                <HiOutlineHome />
              </div>
              <div>
                <h4 className="text-[16px] font-semibold text-gray-800">Binghamton, New York</h4>
                <p className="text-sm text-gray-500">4343 Hinkle Deegan Lake Road</p>
              </div>
            </motion.div>

            <motion.div variants={fadeInUp} className="flex gap-5">
              <div className="text-[#8896ff] text-3xl">
                <HiOutlinePhone />
              </div>
              <div>
                <h4 className="text-[16px] font-semibold text-gray-800">00 (958) 9865 562</h4>
                <p className="text-sm text-gray-500">Mon to Fri 9am to 6 pm</p>
              </div>
            </motion.div>

            <motion.div variants={fadeInUp} className="flex gap-5">
              <div className="text-[#8896ff] text-3xl">
                <HiOutlineMail />
              </div>
              <div>
                <h4 className="text-[16px] font-semibold text-gray-800">support@colorlib.com</h4>
                <p className="text-sm text-gray-500">Send us your query anytime!</p>
              </div>
            </motion.div>
          </div>

          {/* Right: Form */}
          <div className="lg:col-span-8">
            <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Inputs Group */}
              <motion.div variants={fadeInUp} className="space-y-4">
                <input 
                  type="text" 
                  placeholder="Enter your name" 
                  className="w-full border border-gray-200 p-3 text-sm focus:outline-none focus:border-[#8896ff] transition-colors"
                />
                <input 
                  type="email" 
                  placeholder="Enter email address" 
                  className="w-full border border-gray-200 p-3 text-sm focus:outline-none focus:border-[#8896ff] transition-colors"
                />
                <input 
                  type="text" 
                  placeholder="Enter subject" 
                  className="w-full border border-gray-200 p-3 text-sm focus:outline-none focus:border-[#8896ff] transition-colors"
                />
              </motion.div>

              {/* Textarea Group */}
              <motion.div variants={fadeInUp} className="h-full">
                <textarea 
                  placeholder="Enter Message" 
                  className="w-full h-[165px] md:h-full border border-gray-200 p-3 text-sm focus:outline-none focus:border-[#8896ff] transition-colors resize-none"
                ></textarea>
              </motion.div>

              {/* Submit Button */}
              <motion.div 
                variants={fadeInUp}
                className="md:col-span-2 flex justify-end"
              >
                <button 
                  type="submit"
                  className="bg-[#8896ff] hover:bg-[#7080f0] text-white text-[12px] font-bold tracking-widest px-8 py-4 transition-all uppercase"
                >
                  Send Message
                </button>
              </motion.div>
            </form>
          </div>

        </motion.div>
      </section>
    </div>
    
    
    <Footer/>
    
    
    </>
  );
};

export default ContactPage;