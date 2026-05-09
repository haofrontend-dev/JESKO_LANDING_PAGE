"use client";

import { useRef } from "react";
import { useScroll, useTransform, motion } from "framer-motion";

export default function Globe() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end end"],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [1.2, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.4], [0, 1]);
  const listY = useTransform(scrollYProgress, [0, 0.5, 1], [50, 0, -50]);

  const cities = ["London", "Dubai", "Doha", "Geneva", "Miami", "Berlin", "Cape Town", "Mexico City", "Tokyo"];

  return (
    <div id="global" ref={containerRef} className="relative h-screen w-full bg-[#050505] overflow-hidden flex flex-col justify-between">
      <motion.div 
        className="absolute inset-0 z-0 flex items-center justify-end"
        style={{ scale, opacity }}
      >
        <div className="absolute inset-0 flex items-end justify-center pointer-events-none pb-24 overflow-hidden">
          <h1 className="text-[25vw] font-bold tracking-tighter text-white/[0.03] leading-none uppercase select-none">
            Global
          </h1>
        </div>

        <div className="w-full md:w-3/4 h-full relative">
          <video
            src="/globe-loop.mp4"
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover opacity-80 mix-blend-screen"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#050505] via-transparent to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent" />
        </div>
      </motion.div>

      <div className="relative z-10 flex-col flex h-full justify-between md:items-start items-center pb-12 pt-32 px-12 md:px-32">
        <div className="w-full flex justify-center items-center gap-6 text-2xl md:text-4xl font-medium pt-12">
          <span>Fly anywhere</span>
          <span className="text-white/50 px-4">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.2-1.1.6L2.5 9l8.1 4.5-3.5 3.5-3.6-1-1.5 1.5 4.6 2.4 2.4 4.6 1.5-1.5-1-3.6 3.5-3.5 4.5 8.1c.2.4.6.5 1 .3l2.2-1.2c.4-.2.7-.6.6-1.1z"></path></svg>
          </span>
          <div className="h-[60px] overflow-hidden relative w-[200px]">
             <motion.div className="flex flex-col absolute inset-x-0" style={{ top: "-240px", y: listY }}>
               {cities.map((city, i) => (
                 <div key={city} className={`h-[60px] flex items-center ${i === 4 ? 'text-white' : 'text-white/20'}`}>
                   {city}
                 </div>
               ))}
             </motion.div>
          </div>
        </div>

        <div className="bg-white text-[#222222] p-8 md:p-16 max-w-sm rounded-[2px] shadow-2xl mt-auto relative z-20 translate-y-24 shadow-black/50">
          <h2 className="text-4xl md:text-6xl font-semibold tracking-tighter uppercase mb-2 leading-none">
            5K+<br/>flights
          </h2>
          <div className="w-full h-[1px] bg-black/10 my-8" />
          <p className="text-sm font-medium leading-relaxed uppercase tracking-wider">
            Unrestricted Access<br/>To the globe
          </p>
        </div>
      </div>

      <div className="relative z-10 flex flex-col md:flex-row justify-between items-end border-t border-white/10 pt-8 pb-8 px-12 md:px-24 bg-[#050505] mt-auto">
        <div className="text-white/40 text-xs tracking-widest uppercase mb-4 md:mb-0">
          © {new Date().getFullYear()} Jesko Jets. All rights reserved.
        </div>
        <div className="flex gap-12">
          {["Fleet", "Membership", "Contact"].map((item) => (
            <a key={item} href="#" className="text-white/60 hover:text-white uppercase tracking-widest text-xs transition-colors duration-500">
              {item}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
