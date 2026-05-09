"use client";

import { useRef, useEffect, useCallback, useState } from 'react';
import { useScroll, useTransform, motion, AnimatePresence } from 'framer-motion';
import { useImagePreloader } from '../hooks/useImagePreloader';

const SEQ1_FRAMES = 120;
const SEQ2_FRAMES = 120;
const TOTAL_FRAMES = SEQ1_FRAMES + SEQ2_FRAMES;

export default function CanvasScroll() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const getFileUrlSeq1 = useCallback((index: number) => {
    const padded = index.toString().padStart(3, '0');
    return `/sequence-1/ezgif-frame-${padded}.jpg`;
  }, []);

  const getFileUrlSeq2 = useCallback((index: number) => {
    const padded = index.toString().padStart(3, '0');
    return `/sequence-2/ezgif-frame-${padded}.jpg`;
  }, []);

  const { images: images1, loaded: loaded1, loadedCount: loadedCount1 } = useImagePreloader(SEQ1_FRAMES, getFileUrlSeq1);
  const { images: images2, loaded: loaded2, loadedCount: loadedCount2 } = useImagePreloader(SEQ2_FRAMES, getFileUrlSeq2);
  const allLoaded = loaded1 && loaded2;

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Map scroll progress mapping to stagger the frame sequences
  // 0 -> 0.4: Sequence 1 (0 to SEQ1_FRAMES - 1)
  // 0.4 -> 0.5: Pause frames, translate Plane Y-axis
  // 0.5 -> 1.0: Sequence 2 (SEQ1_FRAMES to TOTAL_FRAMES - 1)
  const frameIndex = useTransform(
    scrollYProgress, 
    [0, 0.4, 0.5, 1], 
    [0, SEQ1_FRAMES - 1, SEQ1_FRAMES - 1, TOTAL_FRAMES - 1]
  );

  useEffect(() => {
    if (!allLoaded) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const render = (index: number) => {
      let img;
      if (index < SEQ1_FRAMES) {
        // Render from Sequence 1
        img = images1[index];
      } else {
        // Render from Sequence 2 (Index minus Sequence 1 offset)
        img = images2[index - SEQ1_FRAMES];
      }
      
      if (img && img.complete) {
        // Handle high DPI screens (like Retina displays) correctly
        const dpr = window.devicePixelRatio || 1;
        const rect = canvas.getBoundingClientRect();
        
        // Exact pixel size needed for crisp rendering
        canvas.width = rect.width * dpr;
        canvas.height = rect.height * dpr;
        
        // Scale the canvas context so coordinates map cleanly back to CSS pixels
        ctx.scale(dpr, dpr);

        const hRatio = rect.width / img.width;
        const vRatio = rect.height / img.height;
        const ratio = Math.max(hRatio, vRatio);
        
        const centerShift_x = (rect.width - img.width * ratio) / 2;
        const centerShift_y = (rect.height - img.height * ratio) / 2;

        ctx.clearRect(0, 0, rect.width, rect.height);
        ctx.drawImage(
          img,
          0,
          0,
          img.width,
          img.height,
          centerShift_x,
          centerShift_y,
          img.width * ratio,
          img.height * ratio
        );
      }
    };

    render(0);

    const unsubscribe = frameIndex.on('change', (latest) => {
      render(Math.floor(latest));
    });

    const handleResize = () => render(Math.floor(frameIndex.get()));
    window.addEventListener('resize', handleResize);

    return () => {
      unsubscribe();
      window.removeEventListener('resize', handleResize);
    };
  }, [allLoaded, images1, images2, frameIndex]);

  // Transform bindings for opacities based on scroll to match exact layout request
  // Scene 1 elements
  const windowTextOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);
  const windowYFade = useTransform(scrollYProgress, [0, 0.15], [0, -100]);
  const windowBlur = useTransform(scrollYProgress, [0, 0.15], ["blur(0px)", "blur(10px)"]);

  // Scene 2 elements
  const introOpacity = useTransform(scrollYProgress, [0.15, 0.35, 0.45, 0.55], [0, 1, 1, 0]);
  const introY = useTransform(scrollYProgress, [0.15, 0.35, 0.45, 0.55], [100, 0, 0, -100]);
  const introBlur = useTransform(scrollYProgress, [0.15, 0.25, 0.45, 0.55], ["blur(10px)", "blur(0px)", "blur(0px)", "blur(10px)"]);
  const textColorTransform = useTransform(scrollYProgress, [0.5, 0.6], ["#ffffff", "#222222"]);
  const textColorClassTransform = useTransform(scrollYProgress, [0.4, 0.5], ["0px 0px 8px rgba(0,0,0,0.8)", "0px 0px 0px rgba(0,0,0,0)"]);

  // Background canvas transitions (scale effect and crossfade)
  // The scale only happens between 0.4 and 0.5 while the plane frame is paused
  const canvasScale = useTransform(scrollYProgress, [0.4, 0.5], [1, 1.1]);
  
  // Crossfade effect to hide the hard switch between sequence frames
  const canvasOpacity = useTransform(scrollYProgress, [0.45, 0.5, 0.55], [1, 0, 1]);

  // Scene 3 elements
  const planeTextOpacity = useTransform(scrollYProgress, [0.55, 0.60, 0.70, 0.75], [0, 1, 1, 0]);
  const planeTextY = useTransform(scrollYProgress, [0.55, 0.60, 0.70, 0.75], [100, 0, 0, -100]);
  const planeTextScale = useTransform(scrollYProgress, [0.55, 0.60], [0.95, 1]);
  const planeTextBlur = useTransform(scrollYProgress, [0.55, 0.60, 0.70, 0.75], ["blur(15px)", "blur(0px)", "blur(0px)", "blur(15px)"]);

  // Scene 4 elements
  const specsOpacity = useTransform(scrollYProgress, [0.70, 0.75, 0.85, 0.90], [0, 1, 1, 0]);
  const specsY = useTransform(scrollYProgress, [0.70, 0.75, 0.85, 0.90], [100, 0, 0, -100]);
  const specsBlur = useTransform(scrollYProgress, [0.70, 0.75, 0.85, 0.90], ["blur(10px)", "blur(0px)", "blur(0px)", "blur(10px)"]);

  return (
    <>
      <AnimatePresence>
        {!allLoaded && (
          <motion.div 
            className="fixed inset-0 z-[100] bg-[#050505] flex flex-col items-center justify-center"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5, ease: "easeInOut", delay: 0.5 }}
          >
            <motion.div 
              className="w-16 h-16 border-[1.5px] border-white/10 border-t-white rounded-full animate-spin mb-8"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            />
            <motion.h2 
              className="text-white/80 text-[10px] tracking-[0.6em] uppercase font-light"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            >
              Preparing Flight
            </motion.h2>
          </motion.div>
        )}
      </AnimatePresence>
      <div id="about" ref={containerRef} className="relative h-[800vh] bg-[#050505]">
        {/* Navigation Anchors */}
        <div id="fleet" className="absolute top-[550vh] w-full h-10 pointer-events-none" />

      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
        <motion.div 
          className="absolute inset-0 w-full h-full"
          style={{ scale: canvasScale, opacity: canvasOpacity, transformOrigin: "center center" }}
        >
          <canvas ref={canvasRef} className="absolute inset-0 w-full h-full object-cover" />
        </motion.div>

        {/* --- SCENE 1 --- */}
        <motion.div 
          className="absolute inset-0 pointer-events-none p-6 md:p-12 flex flex-col justify-between"
          style={{ opacity: windowTextOpacity, y: windowYFade, filter: windowBlur }}
        >
          <div className="flex justify-between w-full pt-10 px-8">
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-medium tracking-normal text-white drop-shadow-lg leading-tight">
              We are<br />movement
            </h1>
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-medium tracking-normal text-white text-right drop-shadow-lg leading-tight">
              We are<br />distinction
            </h1>
          </div>
          
          <div className="absolute left-10 md:left-20 top-1/2 -translate-y-1/2">
            <h2 className="text-sm md:text-base font-medium tracking-widest text-white uppercase drop-shadow-md leading-relaxed">
              To<br />Navigate<br />The World
            </h2>
          </div>
          
          <div className="flex justify-center w-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 mt-32 md:mt-48">
            <h3 className="text-sm md:text-base tracking-[0.4em] font-medium text-white uppercase text-center opacity-90 drop-shadow-md border-b border-white pb-2">
              Jesko Jets
            </h3>
          </div>
          
          <div className="absolute bottom-12 left-10 md:left-20">
            <div className="text-xs uppercase tracking-widest text-white opacity-60 max-w-[200px] leading-loose">
              Setting the standard for modern bespoke aviation.
            </div>
          </div>
        </motion.div>

        {/* --- SCENE 2 --- */}
        <motion.div 
          className="absolute inset-0 pointer-events-none flex flex-col items-center justify-center p-8 text-white"
          style={{ opacity: introOpacity, y: introY, filter: introBlur, textShadow: textColorClassTransform }}
        >
          <motion.h2 className="text-3xl md:text-4xl lg:text-[40px] font-medium leading-[1.2] tracking-normal text-left max-w-[800px]">
            Jesko Jets™ is a private aviation operator with over 5,000 missions completed across 150+ countries. 
            From international executives to global industries, our clients trust us to deliver on time, every time.
          </motion.h2>

          <div className="flex gap-16 md:gap-32 mt-20 max-w-[800px] w-full items-start">
            <div className="text-left max-w-[280px]">
              <h4 className="text-xl mb-4 font-semibold tracking-normal">Mission One,<br />Excellence</h4>
              <p className="text-sm text-white/90 font-light leading-relaxed">
                Our core values, born in aviation history, drive us to redefine boundaries and provide the finest curated service in the skies.
              </p>
            </div>
            <div className="text-left max-w-[280px]">
              <h4 className="text-xl mb-4 font-semibold tracking-normal">Engineering,<br />A Precision</h4>
              <p className="text-sm text-white/90 font-light leading-relaxed">
                Unmatched attention to detail curated in our pursuit of perfection, maintaining unparalleled safety protocols worldwide.
              </p>
            </div>
          </div>
        </motion.div>

        {/* --- SCENE 3 --- */}
        <motion.div 
          className="absolute inset-0 pointer-events-none p-8 md:px-24 pt-32 flex flex-col items-center justify-center"
          style={{ opacity: planeTextOpacity, y: planeTextY, scale: planeTextScale, filter: planeTextBlur, color: textColorTransform }}
        >
          <div className="flex justify-between items-center w-full">
            <h2 className="text-6xl md:text-8xl lg:text-[140px] font-medium tracking-tighter mix-blend-difference">
              Fly in
            </h2>
            <h2 className="text-6xl md:text-8xl lg:text-[140px] font-medium tracking-tighter mix-blend-difference">
              Luxury
            </h2>
          </div>
          
          <div className="flex justify-between items-start w-full mt-12 md:mt-32">
            <div className="max-w-[200px]">
              <h3 className="text-xl md:text-2xl font-medium leading-[1.1] text-[#222222]">Luxury<br/>that moves<br/>with you</h3>
            </div>
            <div className="max-w-[320px] text-right text-[#222222]">
              <div className="flex justify-between items-center border-b border-black/20 pb-2 mb-4">
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#222222]/80">Gulfstream</span>
                <span className="text-[10px] font-bold uppercase tracking-widest border border-black/10 px-1 rounded-sm">650ER</span>
              </div>
              <p className="text-[11px] font-medium leading-relaxed text-left opacity-90">
                Featuring wings designed to minimize anything that could disrupt its natural aerodynamic balance, and powered by high-thrust Rolls-Royce BR725 A1-12 engines, the Gulfstream G650 is engineered for exceptional range and top-end speed.
              </p>
            </div>
          </div>
        </motion.div>

        {/* --- SCENE 4 --- */}
        <motion.div 
          className="absolute inset-0 pointer-events-none p-6 md:p-8 lg:px-24 pt-32 md:pt-48 flex flex-col md:flex-row justify-between"
          style={{ opacity: specsOpacity, y: specsY, filter: specsBlur }}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6 md:gap-x-12 md:gap-y-12 max-w-full md:max-w-[500px] w-full text-[#222222]">
            <div>
              <div className="text-[9px] font-extrabold uppercase tracking-widest text-[#222222]/40 mb-1">Maximum Operating Range</div>
              <div className="text-[11px] md:text-[13px] font-bold uppercase">11,263 KM</div>
            </div>
            <div>
              <div className="text-[9px] font-extrabold uppercase tracking-widest text-[#222222]/40 mb-1">Speed</div>
              <div className="text-[11px] md:text-[13px] font-bold uppercase">480 KNOTS</div>
            </div>
            <div>
              <div className="text-[9px] font-extrabold uppercase tracking-widest text-[#222222]/40 mb-1">Passenger Capacity</div>
              <div className="text-[11px] md:text-[13px] font-bold uppercase">Up to 12 Seats (+1 Cabin Server)</div>
            </div>
            <div>
              <div className="text-[9px] font-extrabold uppercase tracking-widest text-[#222222]/40 mb-1">Endurance</div>
              <div className="text-[11px] md:text-[13px] font-bold uppercase">14 HRS (Max for European Based)</div>
            </div>
            <div className="border-b border-black/10 pb-4 md:pb-6 md:col-span-2 flex justify-between">
              <div>
                <div className="text-[9px] font-extrabold uppercase tracking-widest text-[#222222]/40 mb-1">Baggage Capacity</div>
                <div className="text-[11px] md:text-[13px] font-bold uppercase">5.52 M³</div>
              </div>
              <div className="text-left w-1/2">
                <div className="text-[9px] font-extrabold uppercase tracking-widest text-[#222222]/40 mb-1">Cruising Altitude</div>
                <div className="text-[11px] md:text-[13px] font-bold uppercase">15,544 M</div>
              </div>
            </div>
            <div className="md:col-span-2 mt-2 md:mt-0">
              <div className="text-[9px] font-extrabold uppercase tracking-widest text-[#222222]/40 mb-2 md:mb-4">Specification</div>
              <div className="flex justify-between text-[10px] md:text-[11px] font-bold uppercase mb-2">
                <span>Cabin Length</span><span>14.05 M</span>
              </div>
              <div className="flex justify-between text-[10px] md:text-[11px] font-bold uppercase mb-2">
                <span>Cabin Width</span><span>2.49 M</span>
              </div>
              <div className="flex justify-between text-[10px] md:text-[11px] font-bold uppercase">
                <span>Cabin Height</span><span>1.92 M</span>
              </div>
            </div>
          </div>
          
          <div className="hidden md:block absolute right-12 lg:right-24 top-[35%] max-w-[280px] text-[#222222]">
            <h4 className="text-[10px] font-extrabold uppercase text-[#222222]/80 tracking-widest mb-10 leading-relaxed">Direct access to<br/>private travel</h4>
            <p className="text-[14px] font-medium leading-loose text-left mix-blend-multiply opacity-90">
              A true time-saving machine it brings Tokyo and New York an hour closer, and at 92% of the speed of sound, it can circle the globe with just a single stop.
            </p>
          </div>
        </motion.div>

      </div>
    </div>
    </>
  );
}
