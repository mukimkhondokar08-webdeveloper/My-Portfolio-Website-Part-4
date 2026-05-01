import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiHeart, FiMessageSquare } from 'react-icons/fi';

const blogPosts = [
  {
    id: 1,
    title: "BREAK THROUGH SELF DOUBT AND FEAR",
    desc: "Dream interpretation has many forms; it can be done be done for the sake of fun, hobby or can be taken up as a serious career.",
    author: "Mark Wiens",
    authorImg: "https://randomuser.me/api/portraits/women/44.jpg",
    date: "13th Dec",
    likes: 15,
    comments: "04",
    image: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?q=80&w=500&auto=format&fit=crop"
  },
  {
    id: 2,
    title: "PORTABLE FASHION FOR YOUNG WOMEN",
    desc: "You may be a skillful, effective employer but if you don't trust your personnel and the opposite, then the chances of improving.",
    author: "Mark Wiens",
    authorImg: "https://randomuser.me/api/portraits/women/44.jpg",
    date: "13th Dec",
    likes: 15,
    comments: "04",
    image: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=500&auto=format&fit=crop"
  },
  {
    id: 3,
    title: "DO DREAMS SERVE AS A PREMONITION",
    desc: "So many of us are demotivated to achieve anything. Such people are not enthusiastic about anything. They don't want to work involved.",
    author: "Mark Wiens",
    authorImg: "https://randomuser.me/api/portraits/women/44.jpg",
    date: "13th Dec",
    likes: 15,
    comments: "04",
    image: "https://images.unsplash.com/photo-1505234486350-b9f8e4455a9c?q=80&w=500&auto=format&fit=crop"
  },
  {
    id: 4,
    title: "THE FUTURE OF CREATIVE DESIGN",
    desc: "Technology is changing the way we look at design. Explore how AI and VR are shaping the next generation of visual arts.",
    author: "Mark Wiens",
    authorImg: "https://randomuser.me/api/portraits/women/44.jpg",
    date: "13th Dec",
    likes: 22,
    comments: "08",
    image: "https://images.unsplash.com/photo-1493612276216-ee3925520721?q=80&w=500&auto=format&fit=crop"
  }
];

const BlogSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsToShow, setItemsToShow] = useState(3);

  // Handle responsiveness for slider
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) setItemsToShow(1);
      else if (window.innerWidth < 1024) setItemsToShow(2);
      else setItemsToShow(3);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % (blogPosts.length - itemsToShow + 1));
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? blogPosts.length - itemsToShow : prev - 1));
  };

  return (
    <section className="py-20 px-4 max-w-7xl mx-auto font-sans bg-white overflow-hidden">
      {/* Header */}
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold text-[#222] mb-5">
          Latest Posts From Our Blog
        </h2>
        <p className="text-gray-500 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
          You may be a skillful, effective employer but if you don't trust your personnel and the opposite, then the
          chances of improving and expanding the business
        </p>
      </div>

      {/* Custom Slider Wrapper */}
      <div className="relative group">
        <div className="overflow-hidden">
          <motion.div 
            className="flex gap-6"
            animate={{ x: `-${currentIndex * (100 / itemsToShow)}%` }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          >
            {blogPosts.map((post) => (
              <div 
                key={post.id} 
                className={`flex-shrink-0 mb-4`}
                style={{ width: `calc(${100 / itemsToShow}% - ${(itemsToShow - 1) * 1.5}rem / ${itemsToShow})` }}
              >
                {/* Image */}
                <div className="overflow-hidden relative h-64 mb-4">
                  <img 
                      src={post.image} 
                      alt={post.title} 
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                    />
                </div>

                {/* Meta Bar */}
                <div className="flex items-center justify-between text-[13px] text-gray-600 mb-4">
                  <div className="flex items-center gap-2">
                    <img src={post.authorImg} alt="" loading="lazy" className="w-6 h-6 rounded-full" />
                    <span className="hover:text-blue-600 cursor-pointer transition-colors">{post.author}</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <span>{post.date}</span>
                    <span className="flex items-center gap-1 cursor-pointer hover:text-blue-600">
                      <FiHeart /> {post.likes}
                    </span>
                    <span className="flex items-center gap-1 cursor-pointer hover:text-blue-600">
                      <FiMessageSquare /> {post.comments}
                    </span>
                  </div>
                </div>

                {/* Text Content */}
                <div className="text-left">
                  <h3 className="text-[17px] font-bold text-[#222] mb-3 hover:text-blue-600 cursor-pointer transition-colors leading-snug">
                    {post.title}
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed">
                    {post.desc}
                  </p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Navigation Dots (Optional, for better UX) */}
        <div className="flex justify-center gap-2 mt-10">
          {Array.from({ length: blogPosts.length - itemsToShow + 1 }).map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentIndex(i)}
              className={`h-2 w-2 rounded-full transition-all ${
                currentIndex === i ? "bg-blue-600 w-6" : "bg-gray-300"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogSection; 