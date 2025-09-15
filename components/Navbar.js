"use client";

import Link from "next/link";
import { useState } from "react";
import { AlignJustify, X } from "lucide-react"; // clean toggle icons
import { Droplet } from "react-feather"; // represents water/laundry
import { Patrick_Hand } from "next/font/google";

const patHand = Patrick_Hand({ weight: "400", subsets: ["latin"] });

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { name: "Home", href: "/" },
    { name: "Services", href: "/services" },
    { name: "Book Now", href: "/booking" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <nav className="w-full bg-white shadow-md fixed top-0 left-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <div className={`flex items-center gap-2 ${patHand.className}`}>
          <Droplet size={28} className="text-blue-600" />
          <span className="text-3xl text-blue-600">Spinly</span>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex gap-10 font-medium text-gray-800">
          {links.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="hover:text-blue-600 transition-colors duration-300"
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Mobile Toggle Button */}
        <div className="md:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle Menu"
            className="p-2 rounded-md border border-gray-200 hover:bg-gray-100 transition"
          >
            {isOpen ? <X size={24} className="text-blue-600" /> : <AlignJustify size={24} className="text-blue-600" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white shadow-lg animate-fade-in">
          <div className="flex flex-col px-6 py-6 gap-5 font-medium text-gray-800">
            {links.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="hover:text-blue-600 transition-colors duration-300"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
