"use client";

import { motion } from "framer-motion";
import { Patrick_Hand } from "next/font/google";

const patHand = Patrick_Hand({ weight: "400", subsets: ["latin"] });

export default function CTASection() {
  return (
    <section className="relative py-16 px-6 md:px-12 lg:px-24 bg-gradient-to-r from-blue-600 via-blue-500 to-blue-400 overflow-hidden">
      {/* Subtle overlay for depth */}
      <div className="absolute inset-0 bg-black/20 z-0"></div>

      <div className="relative z-10 text-center max-w-3xl mx-auto">
        <motion.h2
          className={`text-3xl md:text-4xl font-bold mb-4 ${patHand.className} text-white`}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          Ready to Experience Spinly?
        </motion.h2>

        <motion.p
          className="text-base md:text-lg mb-6 text-white/90 leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Let us handle your laundry while you focus on what matters. Fast pickup, eco-friendly wash, and reliable delivery at your convenience.
        </motion.p>

        <motion.a
          href="/booking"
          className="inline-block px-8 py-3 text-base font-semibold rounded-lg bg-white text-blue-600 shadow-lg hover:shadow-2xl hover:bg-gradient-to-r hover:from-white hover:to-gray-100 border border-gray-200 transition-transform duration-300 hover:scale-105"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          Book Now
        </motion.a>
      </div>
    </section>
  );
}
