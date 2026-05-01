import React from 'react';
import { motion } from 'framer-motion';
import { 
  FaRegUser, FaRegCalendarAlt, FaRegEye, FaRegComment, 
  FaFacebookF, FaTwitter, FaGithub, FaBehance, FaSearch, 
  FaChevronRight
} from 'react-icons/fa';
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';

// Animation variants
const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const BlogPage = () => {
  return (
    <>
    
    <Navbar/>

      <div className="relative h-[300px] flex flex-col items-center justify-center text-white bg-gradient-to-r from-[#8896ff] to-[#80c1ff]">
            <motion.h1 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-5xl font-bold mb-4"
            >
             My Blog
            </motion.h1>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="flex items-center gap-2 text-sm md:text-base font-medium"
            >
              <span>Home</span>
              <FaChevronRight className="text-[10px]" />
              <span className="opacity-80">Blog</span>
            </motion.div>
          </div>

    
        <div className="bg-[#f9f9ff] min-h-screen font-sans text-gray-700">
      {/* Container */}
      <div className="max-w-7xl mx-auto px-4 py-10 lg:py-20">
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* LEFT COLUMN: MAIN BLOG CONTENT */}
          <main className="lg:w-2/3">
            <motion.div 
              initial="hidden" 
              whileInView="visible" 
              viewport={{ once: true }} 
              variants={fadeInUp}
              className="bg-white p-0 sm:p-0 shadow-sm border border-gray-100"
            >
              {/* Featured Image */}
              <img 
                src="https://images.unsplash.com/photo-1534685785833-50c529ec3b89?auto=format&fit=crop&w=1200&q=80" 
                alt="Main post" 
                loading="lazy"
                className="w-full h-auto object-cover"
              />

              <div className="p-5 sm:p-10">
                <div className="flex flex-col md:flex-row gap-8">
                  {/* Post Meta */}
                  <div className="md:w-1/4 text-sm text-gray-500 space-y-3">
                    <div className="flex flex-wrap gap-2 text-[#8490ff] font-medium mb-4">
                      <span>Food,</span><span>Technology,</span><span>Politics,</span><span>Lifestyle</span>
                    </div>
                    <div className="flex items-center justify-between md:justify-end gap-2">
                      <span>Mark wiens</span><FaRegUser />
                    </div>
                    <div className="flex items-center justify-between md:justify-end gap-2">
                      <span>12 Dec, 2017</span><FaRegCalendarAlt />
                    </div>
                    <div className="flex items-center justify-between md:justify-end gap-2">
                      <span>1.2M Views</span><FaRegEye />
                    </div>
                    <div className="flex items-center justify-between md:justify-end gap-2">
                      <span>06 Comments</span><FaRegComment />
                    </div>
                    <div className="flex justify-end gap-4 pt-4 border-t border-gray-100">
                      <FaFacebookF className="hover:text-[#8490ff] cursor-pointer" />
                      <FaTwitter className="hover:text-[#8490ff] cursor-pointer" />
                      <FaGithub className="hover:text-[#8490ff] cursor-pointer" />
                      <FaBehance className="hover:text-[#8490ff] cursor-pointer" />
                    </div>
                  </div>

                  {/* Post Content */}
                  <div className="md:w-3/4">
                    <h1 className="text-3xl font-bold text-gray-800 mb-6 hover:text-[#8490ff] transition-colors cursor-pointer">
                      Astronomy Binoculars A Great Alternative
                    </h1>
                    <p className="mb-6 leading-relaxed">
                      MCW boot camps have its supporters and its detractors. Some people do not understand why you should have to spend money on boot camp when you can get the MCW study materials yourself at a fraction of the cost.
                    </p>
                    <p className="mb-6 leading-relaxed">
                      Boot camps have its supporters and its detractors. Some people do not understand why you should have to spend money on boot camp when you can get the MCW study materials yourself at a fraction of the cost. However, who has the willpower to actually sit through a self-imposed MCW training.
                    </p>
                  </div>
                </div>

                {/* Blockquote / Middle Text */}
                <div className="bg-white border-l-2 border-gray-200 p-8 my-10 italic text-gray-600 shadow-sm">
                  MCW boot camps have its supporters and its detractors. Some people do not understand why you should have to spend money on boot camp when you can get the MCW study materials yourself at a fraction.
                </div>

                {/* Gallery */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
                  <img src="https://images.unsplash.com/photo-1490750967868-88aa35482334?auto=format&fit=crop&w=600&q=80" alt="gallery" loading="lazy" className="w-full h-64 object-cover" />
                  <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=600&q=80" alt="gallery" loading="lazy" className="w-full h-64 object-cover" />
                </div>

                <p className="mb-6">
                  MCW boot camps have its supporters and its detractors. Some people do not understand why you should have to spend money on boot camp when you can get the MCW study materials yourself at a fraction of the cost.
                </p>
              </div>
            </motion.div>

            {/* Prev/Next Navigation */}
            <div className="flex flex-col sm:flex-row justify-between border-t border-b border-gray-200 py-6 my-10 gap-4">
              <div className="flex items-center gap-4 group cursor-pointer">
                <img src="https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=100" loading="lazy" className="w-14 h-14 object-cover" alt="prev" />
                <div>
                  <p className="text-xs text-gray-400">Prev Post</p>
                  <h4 className="font-semibold group-hover:text-[#8490ff]">Space The Final Frontier</h4>
                </div>
              </div>
              <div className="flex items-center gap-4 group cursor-pointer text-right justify-end">
                <div>
                  <p className="text-xs text-gray-400">Next Post</p>
                  <h4 className="font-semibold group-hover:text-[#8490ff]">Telescopes 101</h4>
                </div>
                <img src="https://images.unsplash.com/photo-1506318137071-a8e063b4bc04?w=100" loading="lazy" className="w-14 h-14 object-cover" alt="next" />
              </div>
            </div>

            {/* Comments Section */}
            <motion.section 
              initial="hidden" 
              whileInView="visible" 
              viewport={{ once: true }} 
              variants={fadeInUp}
              className="bg-white p-6 sm:p-10 shadow-sm border border-gray-100"
            >
              <h3 className="text-xl font-bold mb-10 text-center border-b pb-4">05 Comments</h3>
              {[
                { name: 'Emily Blunt', img: 'https://i.pravatar.cc/150?u=emily' },
                { name: 'Elsie Cunningham', img: 'https://i.pravatar.cc/150?u=elsie' },
                { name: 'Annie Stephens', img: 'https://i.pravatar.cc/150?u=annie' },
                { name: 'Maria Luna', img: 'https://i.pravatar.cc/150?u=maria' },
                { name: 'Ina Hayes', img: 'https://i.pravatar.cc/150?u=ina' },
              ].map((comment, i) => (
                <div key={i} className="flex gap-4 mb-8 items-start last:mb-0">
                  <img src={comment.img} loading="lazy" className="w-12 h-12 rounded-full" alt="avatar" />
                  <div className="flex-1">
                    <div className="flex justify-between items-center mb-1">
                      <h5 className="font-bold text-sm">{comment.name}</h5>
                      <button className="text-[10px] font-bold uppercase border px-4 py-1 hover:bg-[#8490ff] hover:text-white transition-all">Reply</button>
                    </div>
                    <p className="text-xs text-gray-400 mb-2">December 4, 2017 at 3:12 pm</p>
                    <p className="text-sm text-gray-600 italic">Never say goodbye till the end comes!</p>
                  </div>
                </div>
              ))}
            </motion.section>

            {/* Comment Form */}
            <motion.section 
              initial="hidden" 
              whileInView="visible" 
              viewport={{ once: true }} 
              variants={fadeInUp}
              className="bg-white p-6 sm:p-10 shadow-sm border border-gray-100 mt-10"
            >
              <h3 className="text-xl font-bold mb-10 text-center">Leave a Comment</h3>
              <form className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input type="text" placeholder="Enter Name" className="border p-3 text-sm focus:outline-[#8490ff]" />
                <input type="email" placeholder="Enter email address" className="border p-3 text-sm focus:outline-[#8490ff]" />
                <input type="text" placeholder="Subject" className="border p-3 text-sm md:col-span-2 focus:outline-[#8490ff]" />
                <textarea placeholder="Message" rows="5" className="border p-3 text-sm md:col-span-2 focus:outline-[#8490ff]"></textarea>
                <div className="md:col-span-2 text-center">
                  <button className="bg-[#8490ff] text-white px-10 py-3 uppercase text-xs font-bold hover:bg-black transition-all">Post Comment</button>
                </div>
              </form>
            </motion.section>
          </main>

          {/* RIGHT COLUMN: SIDEBAR */}
          <aside className="lg:w-1/3 space-y-8">
            
            {/* Search */}
            <div className="bg-white p-8 border border-gray-100 shadow-sm">
              <div className="relative">
                <input type="text" placeholder="Search Posts" className="w-full bg-[#8490ff] text-white placeholder-white/70 py-3 px-6 rounded-full text-sm outline-none" />
                <FaSearch className="absolute right-5 top-4 text-white" />
              </div>
            </div>

            {/* Author */}
            <div className="bg-white p-8 border border-gray-100 shadow-sm text-center">
              <img src="https://i.pravatar.cc/150?u=charlie" loading="lazy" className="w-24 h-24 rounded-full mx-auto mb-4 border-4 border-gray-50" alt="author" />
              <h4 className="font-bold text-lg">Charlie Barber</h4>
              <p className="text-sm text-gray-400 mb-4">Senior Blog writer</p>
              <div className="flex justify-center gap-4 mb-4 text-gray-600">
                <FaFacebookF className="hover:text-[#8490ff] cursor-pointer text-xs" />
                <FaTwitter className="hover:text-[#8490ff] cursor-pointer text-xs" />
                <FaGithub className="hover:text-[#8490ff] cursor-pointer text-xs" />
                <FaBehance className="hover:text-[#8490ff] cursor-pointer text-xs" />
              </div>
              <p className="text-sm text-gray-500 leading-relaxed">
                Boot camps have its supporters and its detractors. Some people do not understand why you should have to spend money on boot camp.
              </p>
            </div>

            {/* Popular Posts */}
            <div className="bg-white border border-gray-100 shadow-sm overflow-hidden">
              <h4 className="bg-[#8490ff] text-white text-center py-3 font-bold">Popular Posts</h4>
              <div className="p-6 space-y-6">
                {[
                  { title: "Space The Final Frontier", img: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=100" },
                  { title: "The Amazing Hubble", img: "https://images.unsplash.com/photo-1614728263952-84ea206f99b6?w=100" },
                  { title: "Astronomy Or Astrology", img: "https://images.unsplash.com/photo-1532971500135-26372d8e4111?w=100" },
                  { title: "Asteroids telescope", img: "https://images.unsplash.com/photo-1454789548928-9efd52dc4031?w=100" },
                ].map((post, i) => (
                  <div key={i} className="flex gap-4 items-center group cursor-pointer">
                    <img src={post.img} loading="lazy" className="w-20 h-16 object-cover" alt="thumb" />
                    <div>
                      <h5 className="text-sm font-bold group-hover:text-[#8490ff] transition-colors">{post.title}</h5>
                      <p className="text-xs text-gray-400">02 Hours ago</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Ad Placeholder */}
            <div className="bg-white border border-gray-100 shadow-sm h-[250px] flex items-center justify-center text-gray-300 font-bold uppercase text-center px-10">
              300x250 px <br /> Ad goes here
            </div>

            {/* Categories */}
            <div className="bg-white border border-gray-100 shadow-sm overflow-hidden">
              <h4 className="bg-[#8490ff] text-white text-center py-3 font-bold">Post Categories</h4>
              <div className="p-6 divide-y divide-dashed divide-gray-200">
                {['Technology', 'Lifestyle', 'Fashion', 'Art', 'Food', 'Architecture', 'Adventure'].map((cat, i) => (
                  <div key={i} className="flex justify-between py-3 text-sm hover:text-[#8490ff] cursor-pointer group">
                    <span className="text-gray-600 group-hover:text-[#8490ff]">{cat}</span>
                    <span className="text-gray-400">{Math.floor(Math.random() * 50) + 10}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Newsletter */}
            <div className="bg-white border border-gray-100 shadow-sm overflow-hidden text-center">
              <h4 className="bg-[#8490ff] text-white py-3 font-bold">Newsletter</h4>
              <div className="p-8">
                <p className="text-sm text-gray-500 mb-6">Here, focus on a range of items and features that we use in life without giving them a second thought.</p>
                <div className="flex border text-sm mb-4">
                   <input type="text" placeholder="Enter email" className="w-full p-3 outline-none" />
                   <button className="bg-[#8490ff] text-white px-4 font-bold">Subscribe</button>
                </div>
                <p className="text-[10px] text-gray-400">You can unsubscribe at any time</p>
              </div>
            </div>

            {/* Tag Cloud */}
            <div className="bg-white border border-gray-100 shadow-sm overflow-hidden">
              <h4 className="bg-[#8490ff] text-white text-center py-3 font-bold">Tag Clouds</h4>
              <div className="p-6 flex flex-wrap gap-2">
                {['Technology', 'Fashion', 'Architecture', 'Food', 'Lifestyle', 'Art', 'Adventure'].map((tag, i) => (
                  <span key={i} className="border px-3 py-1 text-[11px] hover:bg-[#8490ff] hover:text-white transition-all cursor-pointer bg-white">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

          </aside>
        </div>
      </div>
    </div>
    
    
    <Footer/>
    
    
    
    </>
  );
};

export default BlogPage;