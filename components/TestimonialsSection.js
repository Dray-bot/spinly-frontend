"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { Patrick_Hand } from "next/font/google";
import { ChevronLeft, ChevronRight } from "lucide-react";

const patHand = Patrick_Hand({ weight: "400", subsets: ["latin"] });

const testimonials = [
  { name: "Jane Doe", feedback: "Spinly made laundry effortless! Fast pickup and delivery. Highly recommend!", avatar: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRHh9Y7tcmwEr_od64uK2G5DokOr_yxia1xVw&s" },
  { name: "John Smith", feedback: "Clothes always come back fresh and neatly folded. Excellent service!", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8cmFuZG9tJTIwcGVvcGxlfGVufDB8fDB8fHww" },
  { name: "Emily Clark", feedback: "Booking was super easy and the team is super friendly. Love Spinly!", avatar: "https://images.unsplash.com/photo-1525134479668-1bee5c7c6845?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8cmFuZG9tJTIwcGVvcGxlfGVufDB8fDB8fHww" },
  { name: "Michael Brown", feedback: "Spinly saves me hours every week. Professional and reliable.", avatar: "https://images.unsplash.com/photo-1496345875659-11f7dd282d1d?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fHJhbmRvbSUyMHBlcnNvbnxlbnwwfHwwfHx8MA%3D%3D" },
];

export default function TestimonialsSection() {
  const [index, setIndex] = useState(0);

  const nextTestimonial = () => setIndex((prev) => (prev + 1) % testimonials.length);
  const prevTestimonial = () => setIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="py-24 bg-blue-50 relative overflow-hidden">
      <h2 className={`text-4xl md:text-5xl font-bold mb-16 text-center text-blue-600 ${patHand.className}`}>
        What Our Customers Say
      </h2>

      <div className="max-w-7xl mx-auto px-4">
        {/* Desktop: show all testimonials */}
        <div className="hidden md:flex gap-6 justify-center">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              className="flex-1 flex flex-col items-center text-center gap-4 p-6 bg-white rounded-xl shadow-xl"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.2 }}
            >
              <Image
                src={t.avatar}
                alt={t.name}
                width={64}
                height={64}
                className="rounded-full object-cover mb-4"
              />
              <p className={`text-lg md:text-xl text-gray-700 ${patHand.className}`}>
                &quot;{t.feedback}&quot;
              </p>
              <span className="font-semibold text-gray-800 mt-2">{t.name}</span>
            </motion.div>
          ))}
        </div>

        {/* Mobile: single testimonial with swipe */}
        <AnimatePresence>
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.7 }}
            className="md:hidden flex flex-col items-center text-center gap-4 p-6 bg-white rounded-xl shadow-xl"
          >
            <Image
              src={testimonials[index].avatar}
              alt={testimonials[index].name}
              width={64}
              height={64}
              className="rounded-full object-cover mb-4"
            />
            <p className={`text-lg md:text-xl text-gray-700 ${patHand.className}`}>
              &quot;{testimonials[index].feedback}&quot;
            </p>
            <span className="font-semibold text-gray-800 mt-2">{testimonials[index].name}</span>

            {/* Circular Navigation Arrows */}
            <div className="flex justify-between w-full mt-6 px-12">
              <button
                onClick={prevTestimonial}
                className="w-12 h-12 rounded-full bg-white shadow-md hover:bg-blue-100 transition flex items-center justify-center"
                aria-label="Previous"
              >
                <ChevronLeft size={24} className="text-blue-600" />
              </button>
              <button
                onClick={nextTestimonial}
                className="w-12 h-12 rounded-full bg-white shadow-md hover:bg-blue-100 transition flex items-center justify-center"
                aria-label="Next"
              >
                <ChevronRight size={24} className="text-blue-600" />
              </button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
