import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiArrowUp, FiArrowDown } from 'react-icons/fi';

const testimonials = [
  {
    id: 1,
    name: "Harriet Maxwell",
    role: "CEO at Google",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
    feedback: "Do you want to be even more successful? Learn to love learning and growth. The more effort you put into improving your skills, the bigger the payoff you."
  },
  {
    id: 2,
    name: "Carolyn Craig",
    role: "CEO at Facebook",
    image: "https://randomuser.me/api/portraits/women/68.jpg",
    feedback: "A purpose is the eternal condition for success. Every former smoker can tell you just how hard it is to stop smoking cigarettes. However."
  },
  {
    id: 3,
    name: "James Robinson",
    role: "CTO at Amazon",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    feedback: "Working with this team has been a game changer for our brand. Their attention to detail and creative vision is truly world-class."
  },
  {
    id: 4,
    name: "Sarah Jenkins",
    role: "Designer at Apple",
    image: "https://randomuser.me/api/portraits/women/22.jpg",
    feedback: "The level of professionalism and the quality of work delivered exceeded our expectations. I highly recommend their eco-friendly approach."
  }
];

const Testimonials = () => {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(0); // 1 for down, -1 for up

  // Slider Logic: Show 2 items on desktop, 1 on mobile
  const nextSlide = () => {
    setDirection(1);
    setIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setDirection(-1);
    setIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  // Get the two items to display (circular logic)
  const displayItems = [
    testimonials[index],
    testimonials[(index + 1) % testimonials.length]
  ];

  return (
    <section className="py-20 px-4 bg-[#f9faff] min-h-[500px] flex flex-col items-center justify-center font-sans">
      {/* Header Section */}
      <div className="text-center mb-16 max-w-2xl">
        <h2 className="text-3xl md:text-4xl font-bold text-[#222] mb-4">
          Client’s Feedback About Me
        </h2>
        <p className="text-gray-500 text-sm md:text-base leading-relaxed">
          Everything you need to accept card payments and grow your business anywhere on the planet.
        </p>
      </div>

      {/* Slider Container */}
      <div className="relative w-full max-w-6xl flex flex-col md:flex-row items-center gap-6">
        
        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full overflow-hidden p-2">
          <AnimatePresence mode="wait" custom={direction}>
            {displayItems.map((item, idx) => (
              <motion.div
                key={`${item.id}-${index}`}
                custom={direction}
                initial={{ opacity: 0, x: direction > 0 ? 50 : -50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction > 0 ? -50 : 50 }}
                transition={{ duration: 0.4, ease: "easeInOut" }}
                className="bg-white p-8 rounded-sm shadow-sm hover:shadow-md transition-shadow duration-300 flex items-start gap-5 border border-gray-50"
              >
                {/* Profile Image */}
                <img 
                  src={item.image} 
                  alt={item.name} 
                  loading="lazy"
                  className="w-12 h-12 rounded-full object-cover flex-shrink-0"
                />
                
                {/* Content */}
                <div>
                  <p className="text-gray-500 text-[14px] leading-relaxed mb-6">
                    {item.feedback}
                  </p>
                  <h4 className="text-lg font-bold text-[#222] mb-1 leading-none">
                    {item.name}
                  </h4>
                  <span className="text-gray-400 text-xs uppercase tracking-wider">
                    {item.role}
                  </span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Vertical Navigation Buttons */}
        <div className="flex md:flex-col flex-row gap-0 bg-white shadow-lg border border-gray-100 rounded-sm">
          <button 
            onClick={prevSlide}
            className="p-3 hover:bg-blue-600 hover:text-white transition-all duration-300 text-gray-400 border-r md:border-r-0 md:border-b border-gray-100"
            aria-label="Previous"
          >
            <FiArrowUp size={20} />
          </button>
          <button 
            onClick={nextSlide}
            className="p-3 hover:bg-blue-600 hover:text-white transition-all duration-300 text-gray-400"
            aria-label="Next"
          >
            <FiArrowDown size={20} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;