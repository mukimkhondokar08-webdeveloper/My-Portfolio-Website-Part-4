import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiSearch, FiLink } from 'react-icons/fi';

const Projects = () => {
  const [filter, setFilter] = useState('ALL');

  const categories = []; 

  const projectData = [
    { id: 1, category: 'Cakozy', title: 'Cakozy Online', sub: 'Live Project', img: 'https://images.unsplash.com/photo-1546069901-eacef0df6022?auto=format&fit=crop&w=800&q=80', link: 'https://cakozyonline.netlify.app' },
    { id: 2, category: 'College', title: 'College Project', sub: 'Academic', img: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=800&q=80', link: 'https://studyonline123.netlify.app' },
    { id: 3, category: 'Modista', title: 'Modista App', sub: 'Clothing App', img: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&w=800&q=80', link: 'https://modista.netlify.app' }

  ];

  const filteredProjects = filter === 'ALL' 
    ? projectData 
    : projectData.filter(item => item.category === filter);

  const [openProject, setOpenProject] = useState(null);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setOpenProject(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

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
                  loading="lazy"
                  onClick={() => setOpenProject(project)}
                  className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-110 cursor-pointer"
                />
                
                {/* Overlay with Icons (Animated) */}
                <div className="absolute inset-0 bg-blue-600/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                  <a
                    href={project.link || '#'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-white p-3 rounded-full text-blue-600 hover:bg-gray-100 transition-colors"
                    aria-label={`Open ${project.title}`}
                  >
                    <FiLink size={20} />
                  </a>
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

      <AnimatePresence>
        {openProject && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpenProject(null)}
          >
            <motion.div
              className="bg-white rounded-lg max-w-lg w-full mx-4 p-6 shadow-lg"
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mb-4">
                <img src={openProject.img} alt={openProject.title} className="w-full h-60 object-cover rounded-md" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-1">{openProject.title} <span className="text-sm text-gray-400">#{openProject.id}</span></h3>
              <p className="text-sm text-gray-500 mb-4">{openProject.sub}</p>
              <div className="flex items-center justify-between gap-4">
                <a
                  href={openProject.link || '#'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                >
                  Open Project
                </a>
                <button
                  onClick={() => setOpenProject(null)}
                  className="px-4 py-2 border rounded-md text-gray-700 hover:bg-gray-100"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projects;