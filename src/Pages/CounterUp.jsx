import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView, useMotionValue, useSpring } from 'framer-motion';
import { FaCheckCircle, FaUserFriends, FaCoffee, FaUserTie } from 'react-icons/fa';

// Counter Logic Component
const AnimatedNumber = ({ value }) => {
  const ref = useRef(null);
  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, {
    damping: 1000,
    stiffness: 1000,
  });
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (isInView) {
      motionValue.set(value);
    }
  }, [isInView, value, motionValue]);

  useEffect(() => {
    springValue.on("change", (latest) => {
      if (ref.current) {
        ref.current.textContent = Intl.NumberFormat("en-US").format(
          latest.toFixed(0)
        );
      }
    });
  }, [springValue]);

  return <span ref={ref}>0</span>;
};

const CounterSection = () => {
  const stats = [
    {
      id: 1,
      number: 10,
      label: "Projects Completed",
      icon: <FaCheckCircle className="text-3xl mb-4 opacity-80" />,
    },
    {
      id: 2,
      number: 10,
      label: "Happy Clients",
      icon: <FaUserFriends className="text-3xl mb-4 opacity-80" />,
    },
    {
      id: 3,
      number: 10,
      label: "Cups of Coffee",
      icon: <FaCoffee className="text-3xl mb-4 opacity-80" />,
    },
    {
      id: 4,
      number: 10,
      label: "Real Professionals",
      icon: <FaUserTie className="text-3xl mb-4 opacity-80" />,
    },
  ];

  return (
    <section className="w-full py-20 px-4 bg-gradient-to-r from-[#8199ff] via-[#78b1ff] to-[#60caff] text-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-4">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="flex flex-col items-center justify-center text-center"
            >
              {/* Icon - Optional but makes it look professional */}
              {stat.icon}
              
              {/* Animated Number */}
              <h2 className="text-4xl md:text-5xl font-bold mb-2 tracking-tight">
                <AnimatedNumber value={stat.number} />
              </h2>
              
              {/* Label */}
              <p className="text-sm md:text-base font-medium opacity-90 uppercase tracking-wider">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CounterSection;