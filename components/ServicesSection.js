"use client";

import { useRef, useEffect } from "react";
import { motion, useAnimation, useInView } from "framer-motion";
import { Droplet, Thermometer, Package, Truck } from "react-feather";
import { Patrick_Hand } from "next/font/google";

const patHand = Patrick_Hand({ weight: "400", subsets: ["latin"] });

const services = [
  {
    number: "01",
    title: "Washing",
    description: "Gentle and thorough cleaning for all types of fabrics.",
    icon: <Droplet size={28} className="text-blue-600" />,
  },
  {
    number: "02",
    title: "Drying",
    description: "Fast and efficient drying to keep your clothes fresh.",
    icon: <Thermometer size={28} className="text-blue-600" />,
  },
  {
    number: "03",
    title: "Folding",
    description: "Neatly folded clothes delivered ready to use.",
    icon: <Package size={28} className="text-blue-600" />,
  },
  {
    number: "04",
    title: "Pickup & Delivery",
    description: "Convenient door-to-door laundry service.",
    icon: <Truck size={28} className="text-blue-600" />,
  },
];

function ServiceItem({ service, delay }) {
  const ref = useRef(null);
  const controls = useAnimation();
  const isInView = useInView(ref, { once: false, margin: "-100px 0px" });

  useEffect(() => {
    if (isInView) {
      controls.start({ opacity: 1, x: 0, transition: { duration: 0.6, delay } });
    } else {
      controls.start({ opacity: 0, x: -50, transition: { duration: 0.5 } });
    }
  }, [isInView, controls, delay]);

  return (
    <motion.div
      ref={ref}
      className="flex items-start gap-6 relative"
      initial={{ opacity: 0, x: -50 }}
      animate={controls}
    >
      {/* Number Circle */}
      <div className="flex flex-col items-center">
        <div className="w-12 h-12 rounded-full bg-blue-600 text-white flex items-center justify-center text-lg font-bold shadow-md">
          {service.number}
        </div>
        {/* Vertical Line */}
        <div className="w-1 bg-blue-200 flex-1 mt-2"></div>
      </div>

      {/* Content */}
      <div>
        <div className="mb-2">{service.icon}</div>
        <h3 className="text-xl font-semibold text-gray-800">{service.title}</h3>
        <p className="text-gray-600">{service.description}</p>
      </div>
    </motion.div>
  );
}

export default function ServicesSection() {
  return (
    <section className="py-24 bg-gray-50">
      <h2
        className={`text-4xl md:text-5xl font-bold mb-16 ${patHand.className} text-blue-600 text-center`}
      >
        Our Services
      </h2>

      <div className="max-w-4xl mx-auto flex flex-col gap-12 px-4">
        {services.map((service, i) => (
          <ServiceItem key={service.number} service={service} delay={i * 0.2} />
        ))}
      </div>
    </section>
  );
}
