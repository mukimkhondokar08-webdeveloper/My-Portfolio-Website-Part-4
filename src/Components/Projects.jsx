import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiSearch, FiLink } from 'react-icons/fi';

const Projects = () => {
  const [filter, setFilter] = useState('ALL');

  const categories = [];

  const projectData = [
    { id: 1, category: 'VECTOR', title: '2D Vinyl Design', sub: 'vector', img: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?q=80&w=500&auto=format&fit=crop' },
    { id: 2, category: 'VECTOR', title: '2D Vinyl Design', sub: 'vector', img: 'https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?q=80&w=500&auto=format&fit=crop' },
    { id: 3, category: 'UI/UX', title: 'Creative Poster Design', sub: 'Agency', img: 'https://images.unsplash.com/photo-1505330622279-bf7d7fc918f4?q=80&w=500&auto=format&fit=crop' },
    { id: 4, category: 'RASTER', title: 'Embossed Logo Design', sub: 'Portal', img: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=500&auto=format&fit=crop' },
    { id: 5, category: 'VECTOR', title: '3D Helmet Design', sub: 'vector', img: 'https://images.unsplash.com/photo-1527203561188-dae1bc1a417f?q=80&w=500&auto=format&fit=crop' },
    { id: 6, category: 'RASTER', title: '2D Vinyl Design', sub: 'raster', img: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?q=80&w=500&auto=format&fit=crop' },
  ];

  const filteredProjects = filter === 'ALL' 
    ? projectData 
    : projectData.filter(item => item.category === filter);

  return (
    <section id='project' className="py-16 px-4 max-w-7xl mx-auto font-sans">
      {/* Header Section */}
      <div className="text-center mb-12">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-3">
          Our Latest Featured Projects
        </h1>
        <p className="text-gray-500 text-sm md:text-base">
          A selection of our recent work showcasing our expertise in design and creativity.
        </p>
      </div>

      {/* Filter Navigation */}
      <div className="flex flex-wrap justify-center gap-4 md:gap-8 mb-12">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`text-xs md:text-sm font-semibold transition-all duration-300 ${
              filter === cat ? 'text-blue-600' : 'text-gray-800 hover:text-blue-500'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Projects Grid */}
      <motion.div 
        layout
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        <AnimatePresence>
          {filteredProjects.map((project) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              className="group"
            >
              <div className="relative overflow-hidden rounded-xl mb-4">
                <img 
                  src={project.img} 
                  alt={project.title}
                  className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                
                {/* Overlay with Icons (Animated) */}
                <div className="absolute inset-0 bg-blue-600/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                  <button className="bg-white p-3 rounded-full text-blue-600 hover:bg-gray-100 transition-colors">
                    <FiSearch size={20} />
                  </button>
                  <button className="bg-white p-3 rounded-full text-blue-600 hover:bg-gray-100 transition-colors">
                    <FiLink size={20} />
                  </button>
                </div>
              </div>

              {/* Text Content */}
              <div className="text-center">
                <h3 className="text-lg font-bold text-gray-800 hover:text-blue-600 cursor-pointer transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-400 text-sm mt-1 uppercase tracking-wider">
                  {project.sub}
                </p>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
};

export default Projects;