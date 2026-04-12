import React from 'react';
import { motion } from 'framer-motion';

const Skills = () => {
  const skillData = [
    { name: "HTML/CSS", percentage: 95 },
    { name: "JavaScript", percentage: 85 },
    { name: "React", percentage: 87 },
    { name: "Node.js", percentage: 75 },
    { name: "Bootstrap", percentage: 80 },
    { name: "Git", percentage: 80 },
    { name: "Figma", percentage: 80 },
    { name: "MongoDB", percentage: 80 },
    { name: "Express.js", percentage: 80 },
    { name: "API Development", percentage: 80 },

  ];

  return (
    <section className="py-20 px-6 bg-white font-sans">
      <div className="max-w-6xl mx-auto">
        
        {/* Section Header */}
        <div className="mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-[#222]">
            Tools Expertness
          </h2>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-10">
          {skillData.map((skill, index) => (
            <div key={index} className="w-full">
              
              {/* Skill Label & Percentage */}
              <div className="flex justify-between items-center mb-3">
                <span className="text-sm font-medium text-gray-500 uppercase tracking-wide">
                  {skill.name}
                </span>
                <span className="text-sm font-medium text-gray-400">
                  {skill.percentage}%
                </span>
              </div>

              {/* Progress Bar Container */}
              <div className="h-[10px] w-full bg-gray-200 rounded-full overflow-hidden">
                {/* Animated Fill */}
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.percentage}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                  className="h-full rounded-full bg-gradient-to-r from-[#8a90ff] via-[#7da0ff] to-[#60afff]"
                />
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Skills;