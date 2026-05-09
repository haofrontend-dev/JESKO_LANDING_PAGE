"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function FloatingButton() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            className="fixed inset-0 z-[60] bg-black/40 backdrop-blur-sm flex flex-col items-center justify-end pointer-events-auto overflow-hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.button 
              onClick={() => setIsOpen(false)}
              className="bg-white text-[#222] rounded-full p-2.5 mb-6 hover:scale-110 transition-transform shadow-xl"
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 50, opacity: 0 }}
              transition={{ delay: 0.1 }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
            </motion.button>
            
            <motion.div 
              className="bg-white text-[#222] w-[96%] max-w-6xl rounded-[2rem] p-8 md:p-12 mb-8 shadow-2xl relative"
              initial={{ y: "100%", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: "100%", opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
            >
              <div className="flex flex-col xl:flex-row items-start xl:items-center justify-between gap-8 md:gap-12">
                <h2 className="text-4xl md:text-5xl font-medium tracking-tight pr-8">Contact</h2>
                
                <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 w-full">
                  <div className="border-b border-black/10 pb-2">
                    <label className="text-[9px] font-extrabold uppercase tracking-widest text-[#222222]/60 block mb-2">Name</label>
                    <input type="text" placeholder="Type..." className="w-full text-base font-medium outline-none placeholder:font-light placeholder:text-[#222222]/40 bg-transparent" />
                  </div>
                  <div className="border-b border-black/10 pb-2">
                    <label className="text-[9px] font-extrabold uppercase tracking-widest text-[#222222]/60 block mb-2">Email</label>
                    <input type="email" placeholder="Email..." className="w-full text-base font-medium outline-none placeholder:font-light placeholder:text-[#222222]/40 bg-transparent" />
                  </div>
                  <div className="border-b border-black/10 pb-2">
                    <label className="text-[9px] font-extrabold uppercase tracking-widest text-[#222222]/60 block mb-2">Phone</label>
                    <input type="tel" placeholder="Phone..." className="w-full text-base font-medium outline-none placeholder:font-light placeholder:text-[#222222]/40 bg-transparent" />
                  </div>
                  <div className="border-b border-black/10 pb-2">
                    <label className="text-[9px] font-extrabold uppercase tracking-widest text-[#222222]/60 block mb-2">Arriving</label>
                    <input type="text" placeholder="City, Country..." className="w-full text-base font-medium outline-none placeholder:font-light placeholder:text-[#222222]/40 bg-transparent" />
                  </div>
                </div>

                <div className="flex items-center gap-6 shrink-0 mt-4 xl:mt-0">
                  <div className="flex items-center gap-3">
                    <div className="w-4 h-4 rounded-full border border-black/20 flex-shrink-0 cursor-pointer" />
                    <span className="text-[8px] uppercase tracking-widest font-extrabold text-[#222222]/40 max-w-[140px] leading-relaxed">By submitting, you agree to our privacy policy</span>
                  </div>
                  <button className="bg-[#222222] text-white p-3.5 rounded-full hover:bg-black transition-colors hover:scale-105 duration-300 shadow-md">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.2-1.1.6L2.5 9l8.1 4.5-3.5 3.5-3.6-1-1.5 1.5 4.6 2.4 2.4 4.6 1.5-1.5-1-3.6 3.5-3.5 4.5 8.1c.2.4.6.5 1 .3l2.2-1.2c.4-.2.7-.6.6-1.1z"></path></svg>
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className={`fixed bottom-10 left-1/2 -translate-x-1/2 z-50 pointer-events-auto transition-all duration-500 ease-in-out ${isOpen ? 'opacity-0 translate-y-10 pointer-events-none' : 'opacity-100 translate-y-0'}`}>
        <button 
          onClick={() => setIsOpen(true)}
          className="bg-white text-[#222222] px-6 py-3 rounded-full font-bold text-[11px] uppercase tracking-widest flex items-center gap-3 shadow-[0_10px_40px_rgba(0,0,0,0.1)] hover:scale-105 transition-transform duration-300"
        >
          Book the Flight 
          <span className="bg-black/5 rounded-full p-1.5 border border-black/10">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.2-1.1.6L2.5 9l8.1 4.5-3.5 3.5-3.6-1-1.5 1.5 4.6 2.4 2.4 4.6 1.5-1.5-1-3.6 3.5-3.5 4.5 8.1c.2.4.6.5 1 .3l2.2-1.2c.4-.2.7-.6.6-1.1z"></path></svg>
          </span>
        </button>
      </div>
    </>
  );
}
