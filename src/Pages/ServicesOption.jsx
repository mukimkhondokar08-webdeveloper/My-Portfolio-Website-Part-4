import React from 'react'
import { motion } from 'framer-motion';
import { FaChevronRight } from 'react-icons/fa';
const ServicesOption = () => {
  return (
    <>
    
    
         <div className="relative h-[300px] flex flex-col items-center justify-center text-white bg-gradient-to-r from-[#8896ff] to-[#80c1ff]">
            <motion.h1 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-5xl font-bold mb-4"
            >
             Services
            </motion.h1>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="flex items-center gap-2 text-sm md:text-base font-medium"
            >
              <span>Home</span>
              <FaChevronRight className="text-[10px]" />
              <span className="opacity-80">Services</span>
            </motion.div>
          </div>
    
    
    
    
    
    
    
    
    </>
  )
}

export default ServicesOption