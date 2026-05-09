"use client";

import { useRef, useEffect, useCallback } from 'react';
import { useScroll, useTransform, motion } from 'framer-motion';
import { useImagePreloader } from '../hooks/useImagePreloader';

const FRAME_COUNT = 120;

export default function HeroScroll() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const getFileUrl = useCallback((index: number) => {
    const padded = index.toString().padStart(3, '0');
    return `/sequence-1/ezgif-frame-${padded}.jpg`;
  }, []);

  const { images, loaded } = useImagePreloader(FRAME_COUNT, getFileUrl);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const frameIndex = useTransform(scrollYProgress, [0, 1], [0, FRAME_COUNT - 1]);

  useEffect(() => {
    if (!loaded || images.length === 0) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const render = (index: number) => {
      const img = images[index];
      if (img && img.complete) {
        // Adjust canvas dimensions to match inner window or image aspect ratio
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        const hRatio = canvas.width / img.width;
        const vRatio = canvas.height / img.height;
        const ratio = Math.max(hRatio, vRatio);
        const centerShift_x = (canvas.width - img.width * ratio) / 2;
        const centerShift_y = (canvas.height - img.height * ratio) / 2;

        ctx.clearRect(0, 0, canvas.width, canvas.height);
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

    // Initial render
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
  }, [loaded, images, frameIndex]);

  return (
    <div ref={containerRef} className="relative h-[400vh] bg-background">
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full object-cover" />
        
        {/* Luxury Overlay Copy */}
        <motion.div 
          className="relative z-10 flex flex-col items-center justify-center pointer-events-none"
          style={{ opacity: useTransform(scrollYProgress, [0.8, 0.95], [1, 0]) }}
        >
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="text-6xl md:text-8xl font-light tracking-widest text-white uppercase text-center drop-shadow-lg"
          >
            Jesko Jets
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5, delay: 0.5, ease: "easeOut" }}
            className="mt-6 text-xl text-white/80 font-light tracking-widest uppercase drop-shadow-md"
          >
            Ascend Beyond the ordinary
          </motion.p>
        </motion.div>
      </div>
    </div>
  );
}
