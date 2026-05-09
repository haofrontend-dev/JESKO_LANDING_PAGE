"use client";

import { useRef, useState } from "react";
import { useScroll, useTransform, motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

const features = [
  {
    id: "pets",
    title: "Pets",
    image: "/interior-pets.png",
    content: (
      <>
        <p className="mb-4">Dedicated account Managers.<br/>24/7 Support in 40 languages.</p>
        <p>Our experienced team will carefully design every element of your journey with an unprecedented attention to detail.</p>
      </>
    )
  },
  {
    id: "availability",
    title: "High availability",
    image: "/interior-availability.png",
    content: <p>Access to our global fleet anytime, anywhere. We ensure an aircraft is ready when you are, with minimal notice required.</p>
  },
  {
    id: "chefs",
    title: "Inflight Chefs",
    image: "/interior-chefs.png",
    content: <p>Experience world-class dining at 40,000 feet. Our bespoke culinary team crafts menus tailored entirely to your preferences.</p>
  },
  {
    id: "privacy",
    title: "Privacy",
    image: "/interior-privacy.png",
    content: <p>Absolute discretion is our standard. From secure private terminals to confidential flight manifests, your privacy is guaranteed.</p>
  }
];

export default function Interiors() {
  const [activeFeature, setActiveFeature] = useState("pets");
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Parallax effect for the image
  const imageY = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);
  const imageScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.1, 1, 1.1]);

  return (
    <section id="advantages" ref={containerRef} className="relative bg-white text-[#222222] min-h-screen py-24 md:py-0">
      <div className="flex flex-col md:flex-row w-full min-h-screen">
        
        {/* Left Side: Accordion Features */}
        <div className="w-full md:w-1/2 flex flex-col justify-center px-8 md:px-24 lg:px-32 py-16 md:py-0 pt-32 md:pt-0">
          <div className="w-full max-w-md">
            {features.map((feature) => (
              <div key={feature.id} className="border-b border-black/10 last:border-0">
                <button
                  onClick={() => setActiveFeature(feature.id)}
                  className="w-full text-left py-6 font-medium text-lg md:text-xl flex justify-between items-center transition-colors hover:text-black"
                >
                  {feature.title}
                </button>
                <AnimatePresence initial={false}>
                  {activeFeature === feature.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="pb-8 text-sm md:text-base text-[#222222]/70 font-light leading-relaxed">
                        {feature.content}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>

        {/* Right Side: Parallax Image */}
        <div className="w-full md:w-1/2 h-[60vh] md:h-screen relative overflow-hidden bg-[#111]">
          <motion.div 
            className="absolute inset-0 w-full h-[120%]"
            style={{ y: imageY, scale: imageScale }}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeFeature}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.8, ease: "easeInOut" }}
                className="absolute inset-0 w-full h-full"
              >
                <Image
                  src={features.find(f => f.id === activeFeature)?.image || "/interior-pets.png"}
                  alt="Interior View"
                  fill
                  className="object-cover object-center"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  priority
                />
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
