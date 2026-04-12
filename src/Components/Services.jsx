import React from 'react';
import { motion } from 'framer-motion';
// Importing icons that match the image style
import { FiPieChart, FiMonitor, FiCamera, FiImage, FiTablet, } from 'react-icons/fi';
import { IoRocketOutline } from 'react-icons/io5';

const Services = () => {
  const serviceData = [
    {
      id: 1,
      icon: <FiPieChart />,
      title: "Web Design",
      desc: "“It is not because things are difficult that we do not dare; it is because we do not dare that they are difficult.”"
    },
    {
      id: 2,
      icon: <FiMonitor />,
      title: "Web Development",
      desc: "If you are an entrepreneur, you know that your success cannot depend on the opinions of others. Like the wind, opinions."
    },
    {
      id: 3,
      icon: <FiCamera />,
      title: "Api Integration",
      desc: "Do you want to be even more successful? Learn to love learning and growth. The more effort you put into improving your skills."
    },
    {
      id: 4,
      icon: <FiImage />,
      title: "Frontend Development",
      desc: "Hypnosis quit smoking methods maintain caused quite a stir in the medical world over the last two decades. There is a lot of argument."
    },
    {
      id: 5,
      icon: <FiTablet />,
      title: "Backend Development",
      desc: "Do you sometimes have the feeling that you’re running into the same obstacles over and over again? Many of my conflicts."
    },
    {
      id: 6,
      icon: <IoRocketOutline />,
      title: "SEO Optimization",
      desc: "You’ve heard the expression, “Just believe it and it will come.” Well, technically, that is true, however, ‘believing’ is not just thinking that."
    }
  ];

  // Animation Variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.6, ease: "easeOut" } 
    }
  };

  return (
    <section id='services' className="py-24 bg-white px-6 md:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto text-center">
        
        {/* Header Section */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-20"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-[#222] mb-4">
            My Offered Services
          </h2>
          <p className="text-gray-500 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
            At about this time of year, some months after New Year’s resolutions have been made and kept, or made and neglected.
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-16 gap-x-12"
        >
          {serviceData.map((service) => (
            <motion.div 
              key={service.id} 
              variants={itemVariants}
              className="flex flex-col items-center group cursor-default"
            >
              {/* Icon Container */}
              <div className="text-4xl text-[#222] mb-6 transition-colors duration-300 group-hover:text-[#8490ff]">
                {service.icon}
              </div>
              
              {/* Title */}
              <h3 className="text-lg font-bold text-[#222] mb-4 transition-colors duration-300 group-hover:text-[#8490ff]">
                {service.title}
              </h3>
              
              {/* Description */}
              <p className="text-gray-500 text-[14px] leading-[1.8] max-w-xs transition-colors duration-300">
                {service.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default Services;