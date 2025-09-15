"use client";

import { useRef, useEffect } from "react";
import { motion, useAnimation, useInView } from "framer-motion";
import { Patrick_Hand } from "next/font/google";

const patHand = Patrick_Hand({ weight: "400", subsets: ["latin"] });

export default function HeroSection() {
  const ref = useRef(null);
  const controls = useAnimation();
  const isInView = useInView(ref, { once: false, margin: "-100px 0px" });

  useEffect(() => {
    // Initial fade-in
    controls.start({ opacity: 1, y: 0, transition: { duration: 1 } });
  }, [controls]);

  useEffect(() => {
    // Fade in/out on scroll
    if (isInView) {
      controls.start({ opacity: 1, y: 0, transition: { duration: 1 } });
    } else {
      controls.start({ opacity: 0, y: 20, transition: { duration: 0.5 } });
    }
  }, [isInView, controls]);

  return (
    <section className="relative flex flex-col items-center justify-center text-center py-32 px-4 md:px-0 overflow-hidden h-screen">
      {/* Video Background */}
      <video
        className="absolute top-0 left-0 w-full h-full object-cover md:object-top z-0"
        autoPlay
        loop
        muted
        playsInline
      >
        <source
          src="https://cdn.pixabay.com/video/2020/03/04/33220-396487864_large.mp4"
          type="video/mp4"
        />
      </video>

      {/* Gradient Overlay / Light Rays */}
      <motion.div
        className="absolute inset-0 z-10 bg-gradient-to-b from-black/20 via-transparent to-black/30"
        animate={{ opacity: [0.8, 1, 0.8] }}
        transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
      />

      {/* Hero Content */}
      <div ref={ref} className="relative z-20 max-w-2xl px-4 md:px-0">
        <motion.h1
          className={`text-5xl md:text-6xl font-bold text-blue-600 mb-6 ${patHand.className}`}
          initial={{ opacity: 0, y: 20 }}
          animate={controls}
        >
          Spinly Laundry
        </motion.h1>

        <motion.p
          className="text-lg md:text-xl text-white mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={controls}
        >
          Fast, reliable laundry service at your doorstep. Washing, drying, folding –
          we handle it all so you can focus on what matters most.
        </motion.p>

        <motion.a
          href="/booking"
          className="px-8 py-4 rounded-full bg-gradient-to-r from-blue-500 to-blue-400 text-white font-semibold shadow-md hover:shadow-lg hover:from-blue-600 hover:to-blue-500 transition-all duration-300"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          animate={controls}
        >
          Book Your Laundry
        </motion.a>
      </div>
    </section>
  );
}
