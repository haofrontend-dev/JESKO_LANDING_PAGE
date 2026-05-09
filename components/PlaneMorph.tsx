"use client";

import { useRef, useEffect, useCallback } from 'react';
import { useScroll, useTransform, motion } from 'framer-motion';
import { useImagePreloader } from '../hooks/useImagePreloader';

const FRAME_COUNT = 120; // Assuming same frame count

export default function PlaneMorph() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const getFileUrl = useCallback((index: number) => {
    const padded = index.toString().padStart(3, '0');
    return `/sequence-2/ezgif-frame-${padded}.jpg`;
  }, []);

  const { images, loaded } = useImagePreloader(FRAME_COUNT, getFileUrl);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const frameIndex = useTransform(scrollYProgress, [0, 1], [0, FRAME_COUNT - 1]);
  // Opacity controls to fade in the text when zooming
  const textOpacity = useTransform(scrollYProgress, [0.2, 0.5, 0.8, 1], [0, 1, 1, 0]);

  useEffect(() => {
    if (!loaded || images.length === 0) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const render = (index: number) => {
      const img = images[index];
      if (img && img.complete) {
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
    <div ref={containerRef} className="relative h-[300vh] bg-background">
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full object-cover" />

        <motion.div 
          className="relative z-10 p-8 max-w-4xl text-center pointer-events-none"
          style={{ opacity: textOpacity }}
        >
          <h2 className="text-4xl md:text-6xl font-light tracking-widest text-white uppercase drop-shadow-xl">
            Engineering Marvel
          </h2>
          <p className="mt-8 text-lg text-white/80 font-light leading-relaxed max-w-2xl mx-auto drop-shadow-lg">
            A seamless transition from blueprint to reality. Experience unparalleled aerodynamics and
            crafted precision at every angle. The sky is no longer a limit.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
