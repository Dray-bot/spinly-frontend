"use client";

import { motion, useAnimation, useInView } from "framer-motion";
import { useRef, useEffect } from "react";
import { Patrick_Hand } from "next/font/google";

const patHand = Patrick_Hand({ weight: "400", subsets: ["latin"] });

const plans = [
  {
    name: "Basic",
    price: "$15",
    features: ["Wash & Fold", "Pick-up available", "1 Day Service"],
    highlight: false,
  },
  {
    name: "Standard",
    price: "$25",
    features: ["Wash, Fold & Iron", "Pick-up & Delivery", "Same Day Service"],
    highlight: true,
  },
  {
    name: "Premium",
    price: "$40",
    features: ["Delicate Care", "Eco-Friendly Detergents", "Express 12hr Service"],
    highlight: false,
  },
];

function PlanCard({ plan }) {
  const ref = useRef(null);
  const controls = useAnimation();
  const isInView = useInView(ref, { margin: "-100px 0px" });

  useEffect(() => {
    if (isInView) {
      controls.start({ opacity: 1, y: 0, transition: { duration: 0.8 } });
    } else {
      controls.start({ opacity: 0, y: 20, transition: { duration: 0.5 } });
    }
  }, [isInView, controls]);

  return (
    <motion.div
      ref={ref}
      animate={controls}
      initial={{ opacity: 0, y: 20 }}
      className={`flex-shrink-0 md:flex-1 p-6 md:p-8 rounded-3xl shadow-lg border transition-transform duration-300 min-w-[260px] md:min-w-0 ${
        plan.highlight
          ? "bg-blue-600 text-white scale-105 border-blue-600"
          : "bg-white text-gray-800 border-gray-200 hover:scale-105"
      }`}
    >
      <h3 className={`text-2xl md:text-3xl font-bold mb-4 ${patHand.className}`}>{plan.name}</h3>
      <p className="text-3xl md:text-4xl font-extrabold mb-6">{plan.price}</p>
      <ul className="mb-6 space-y-2">
        {plan.features.map((feature, i) => (
          <li key={i} className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-blue-500 mt-1"></span>
            {feature}
          </li>
        ))}
      </ul>
      <a
        href="/booking"
        className={`inline-block px-6 py-3 rounded-full font-semibold transition w-full text-center ${
          plan.highlight
            ? "bg-white text-blue-600 hover:bg-gray-100"
            : "bg-blue-600 text-white hover:bg-blue-700"
        }`}
      >
        Choose Plan
      </a>
    </motion.div>
  );
}

export default function PricingSection() {
  return (
    <section className="py-24 bg-gray-50">
      <motion.h2
        className={`text-3xl md:text-5xl font-bold text-center mb-12 md:mb-16 ${patHand.className} text-blue-600`}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      >
        Our Pricing
      </motion.h2>

      <div className="flex md:grid md:grid-cols-3 gap-6 md:gap-8 px-6 md:px-12 lg:px-24 overflow-x-auto md:overflow-visible snap-x snap-mandatory">
        {plans.map((plan, i) => (
          <PlanCard key={i} plan={plan} />
        ))}
      </div>
    </section>
  );
}
