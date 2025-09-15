"use client";

import { useRef, useEffect } from "react";
import { motion, useAnimation, useInView } from "framer-motion";
import { Truck, Droplet, Thermometer, Package } from "react-feather";
import { Patrick_Hand } from "next/font/google";

const patHand = Patrick_Hand({ weight: "400", subsets: ["latin"] });

const steps = [
  { title: "Pickup", description: "We collect your laundry directly from your doorstep.", icon: <Truck size={28} className="text-blue-600" /> },
  { title: "Washing", description: "Gentle and thorough cleaning for all types of fabrics.", icon: <Droplet size={28} className="text-blue-600" /> },
  { title: "Drying", description: "Fast and efficient drying to keep your clothes fresh.", icon: <Thermometer size={28} className="text-blue-600" /> },
  { title: "Folding & Delivery", description: "Neatly folded laundry returned right to your doorstep.", icon: <Package size={28} className="text-blue-600" /> },
];

function Step({ step }) {
  const ref = useRef(null);
  const controls = useAnimation();
  const isInView = useInView(ref, { margin: "-100px 0px -100px 0px" });

  useEffect(() => {
    if (isInView) {
      controls.start({ opacity: 1, x: 0, transition: { duration: 0.7 } });
    } else {
      controls.start({ opacity: 0, x: -50, transition: { duration: 0.7 } });
    }
  }, [isInView, controls]);

  return (
    <div ref={ref} className="relative flex gap-6 md:gap-12">
      {/* Circle and vertical line */}
      <div className="flex flex-col items-center relative">
        <div className="w-1 bg-blue-200 absolute top-0 bottom-0 left-1/2 transform -translate-x-1/2 z-0"></div>
        {isInView && (
          <motion.div
            className="w-5 h-5 rounded-full bg-blue-600 z-10 absolute left-1/2 transform -translate-x-1/2"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5 }}
          />
        )}
      </div>

      {/* Step content */}
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        animate={controls}
        className="pl-6 md:pl-12 flex-1"
      >
        <div className="mb-2">{step.icon}</div>
        <h3 className="text-xl md:text-2xl font-semibold text-gray-800">{step.title}</h3>
        <p className="text-gray-600 md:text-lg">{step.description}</p>
      </motion.div>
    </div>
  );
}

export default function HowItWorksSection() {
  return (
    <section className="py-24 bg-white">
      <h2 className={`text-4xl md:text-5xl font-bold mb-16 ${patHand.className} text-blue-600 text-center`}>
        How Spinly Works
      </h2>

      <div className="max-w-4xl mx-auto flex flex-col gap-24 relative px-4 md:px-0">
        {steps.map((step, i) => (
          <Step key={i} step={step} />
        ))}
      </div>
    </section>
  );
}
