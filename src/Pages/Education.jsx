import React from 'react';
import { motion } from 'framer-motion';

const Qualifications = () => {
  const data = [
    {
      id: 1,
      side: 'right',
      title: "Bachelor of business administration",
      session: "2024-04-24 to 2028-10-30",
      result: "(In Progress)",
      type: "edu"
    },
    {
      id: 2,
      side: 'left',
      title: "Back-end Developer",
      session: "May 2015 to Present",
      company: "Creative IT Institute",
      type: "edu"
    },
    {
      id: 3,
      side: 'right',
      title: "Front-end Development Course",
      session: "2025-02-01 to 2025-10-30",
      company: "Creative IT Institute",
      type: "edu"
    },
    {
      id: 4,
      side: 'left',
      title: "Secondary School Certificate",
      session: "2017-18",
      result: "2.75 (In the Scale of 5.00)",
      type: "edu"
    },
    {
      id: 5,
      side: 'right',
      title: "Higher Secondary School Certificate",
      session: "2018-21",
      result: "3.33 (In the Scale of 5.00)",
      type: "edu"
    }
  ];

  return (
    <section className="py-20 px-4 bg-white font-sans overflow-hidden">
      {/* Header */}
      <div className="text-center mb-20">
        <h2 className="text-3xl md:text-4xl font-bold text-[#222] mb-4">My Qualifications</h2>
        <p className="text-gray-400 text-sm md:text-base">Who are in extremely love with eco friendly system.</p>
      </div>

      <div className="max-w-6xl mx-auto relative">
        {/* Vertical Center Line - Moves to left on mobile */}
        <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 h-full w-[1px] bg-gray-100"></div>

        <div className="space-y-12 md:space-y-0">
          {data.map((item, index) => (
            <div key={item.id} className="relative flex items-center justify-between md:mb-16">
              
              {/* Timeline Dot */}
              <div className="absolute left-4 md:left-1/2 transform -translate-x-1/2 w-3 h-3 bg-[#8a90ff] rounded-full border-4 border-white shadow-[0_0_0_4px_rgba(138,144,255,0.2)] z-10"></div>

              {/* Layout Logic */}
              <div className={`flex flex-col md:flex-row w-full ${item.side === 'left' ? 'md:flex-row-reverse' : ''}`}>
                
                {/* Content Card */}
                <motion.div 
                  initial={{ opacity: 0, x: item.side === 'right' ? 50 : -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className={`ml-12 md:ml-0 w-full md:w-[45%] bg-white p-8 rounded-sm shadow-[0_10px_30px_rgba(0,0,0,0.05)] border border-gray-50 hover:shadow-md transition-shadow`}
                >
                  {/* Left-side Job Style */}
                  {item.type === 'work' ? (
                    <div className="text-center">
                      <div className="flex flex-col items-center mb-4">
                        <span className="text-[10px] font-bold text-gray-300 tracking-[0.2em]">...</span>
                        <h4 className="text-xs font-black text-gray-400 tracking-widest uppercase mb-1">{item.company}</h4>
                        <span className="text-[10px] font-bold text-gray-300 tracking-[0.2em]">...</span>
                      </div>
                      <h3 className="text-lg font-bold text-[#222] mb-2">{item.title}</h3>
                      <p className="text-gray-400 text-sm">{item.session}</p>
                    </div>
                  ) : (
                    /* Right-side Education Style */
                    <div className="text-left">
                      <h3 className="text-lg font-bold text-[#222] mb-3">{item.title}</h3>
                      <p className="text-sm text-gray-500 mb-2 font-medium">
                        Session: <span className="text-gray-300 font-normal">{item.session}</span>
                      </p>
                      <p className="text-sm text-gray-500 font-medium">
                        Result: <span className="text-gray-300 font-normal">{item.result}</span>
                      </p>
                    </div>
                  )}
                </motion.div>

                {/* Spacer for the other side on desktop */}
                <div className="hidden md:block md:w-[45%]"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Qualifications;