"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Patrick_Hand } from "next/font/google";
import { Instagram, Facebook, Twitter, Linkedin } from "react-feather";

const patHand = Patrick_Hand({ weight: "400", subsets: ["latin"] });

export default function Footer() {
  return (
    <motion.footer
      className="bg-white text-gray-800 py-12 px-6 md:px-12 border-t border-gray-200"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 1 }}
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        {/* Logo */}
        <div className={`text-2xl text-blue-600 font-bold ${patHand.className}`}>
          Spinly
        </div>

        {/* Navigation Links */}
        <div className="flex flex-wrap justify-center md:justify-start gap-6 font-medium text-gray-600">
          <Link href="/" className="hover:text-blue-600 transition-colors duration-300">Home</Link>
          <Link href="/services" className="hover:text-blue-600 transition-colors duration-300">Services</Link>
          <Link href="/booking" className="hover:text-blue-600 transition-colors duration-300">Book Now</Link>
          <Link href="/contact" className="hover:text-blue-600 transition-colors duration-300">Contact</Link>
        </div>

        {/* Social Links */}
        <div className="flex gap-4 mt-4 md:mt-0">
          <a href="#" className="p-3 rounded-full bg-gray-100 hover:bg-blue-50 text-gray-700 hover:text-blue-600 transition">
            <Facebook size={20} />
          </a>
          <a href="#" className="p-3 rounded-full bg-gray-100 hover:bg-blue-50 text-gray-700 hover:text-blue-600 transition">
            <Instagram size={20} />
          </a>
          <a href="#" className="p-3 rounded-full bg-gray-100 hover:bg-blue-50 text-gray-700 hover:text-blue-600 transition">
            <Twitter size={20} />
          </a>
          <a href="#" className="p-3 rounded-full bg-gray-100 hover:bg-blue-50 text-gray-700 hover:text-blue-600 transition">
            <Linkedin size={20} />
          </a>
        </div>
      </div>

      {/* Bottom Text */}
      <div className="mt-8 text-center text-gray-400 text-sm">
        &copy; {new Date().getFullYear()} Spinly. All rights reserved.
      </div>
    </motion.footer>
  );
}
