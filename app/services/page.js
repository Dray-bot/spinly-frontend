"use client";

import { useRef } from "react";
import { motion, useAnimation, useInView } from "framer-motion";
import { Truck, Droplet, Thermometer, Package } from "react-feather";
import { Patrick_Hand } from "next/font/google";

const patHand = Patrick_Hand({ weight: "400", subsets: ["latin"] });

const services = [
  {
    title: "Pickup & Delivery",
    description: "We collect and deliver your laundry directly from your doorstep.",
    icon: <Truck size={28} className="text-blue-600" />,
    price: "$5 - $10",
    duration: "30-60 min",
  },
  {
    title: "Washing",
    description: "Gentle and thorough cleaning for all types of fabrics.",
    icon: <Droplet size={28} className="text-blue-600" />,
    price: "$15 - $25",
    duration: "1-2 hours",
  },
  {
    title: "Drying",
    description: "Fast and efficient drying to keep your clothes fresh.",
    icon: <Thermometer size={28} className="text-blue-600" />,
    price: "$10 - $20",
    duration: "1-2 hours",
  },
  {
    title: "Folding & Delivery",
    description: "Neatly folded laundry returned right to your doorstep.",
    icon: <Package size={28} className="text-blue-600" />,
    price: "$5 - $15",
    duration: "30-60 min",
  },
];

function ServiceCard({ service }) {
  const ref = useRef(null);
  const controls = useAnimation();
  const isInView = useInView(ref, { margin: "-100px 0px" });

  if (isInView) {
    controls.start({ opacity: 1, y: 0, transition: { duration: 0.6 } });
  }

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={controls}
      className="flex flex-col md:flex-row gap-6 bg-white shadow-lg rounded-xl p-6 md:p-8 hover:scale-105 transition-transform"
    >
      <div className="flex items-center justify-center w-16 h-16 rounded-full bg-blue-100">
        {service.icon}
      </div>
      <div className="flex-1">
        <h3 className={`text-2xl font-bold mb-2 ${patHand.className} text-gray-800`}>
          {service.title}
        </h3>
        <p className="text-gray-600 mb-4">{service.description}</p>
        <div className="flex gap-6 text-gray-700 font-medium">
          <span>Price: {service.price}</span>
          <span>Duration: {service.duration}</span>
        </div>
      </div>
      <a
        href="/bookings"
        className="mt-4 md:mt-0 self-start px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition"
      >
        Book Now
      </a>
    </motion.div>
  );
}

export default function ServicesPage() {
  return (
    <section className="py-24 bg-gray-50">
      <motion.h2
        className={`text-4xl md:text-5xl font-bold mb-16 text-center text-blue-600 ${patHand.className}`}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        Our Services
      </motion.h2>

      <div className="max-w-6xl mx-auto flex flex-col gap-8 px-4 md:px-0">
        {services.map((service, i) => (
          <ServiceCard key={i} service={service} />
        ))}
      </div>
    </section>
  );
}
