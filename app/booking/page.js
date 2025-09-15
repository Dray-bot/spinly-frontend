"use client";

import { useState, useRef, useEffect } from "react";
import { motion, useAnimation, useInView } from "framer-motion";
import { Patrick_Hand } from "next/font/google";

const patHand = Patrick_Hand({ weight: "400", subsets: ["latin"] });

export default function BookingsPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    pickup: "",
    delivery: "",
    datetime: "",
    instructions: "",
  });

  const [status, setStatus] = useState({ message: "", type: "" });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ message: "", type: "" });
    try {
      const res = await fetch("http://localhost:5000/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const result = await res.json();
      if (!res.ok) throw new Error(result.error || "Failed to submit booking");

      setStatus({ message: "Booking submitted successfully!", type: "success" });
      setFormData({
        name: "",
        email: "",
        phone: "",
        service: "",
        pickup: "",
        delivery: "",
        datetime: "",
        instructions: "",
      });
    } catch (err) {
      setStatus({ message: err.message, type: "error" });
    }
  };

  const fields = [
    { name: "name", type: "text", placeholder: "Full Name" },
    { name: "email", type: "email", placeholder: "Email" },
    { name: "phone", type: "tel", placeholder: "Phone Number" },
    {
      name: "service",
      type: "select",
      placeholder: "Select Service",
      options: ["Basic", "Standard", "Premium"],
    },
    { name: "pickup", type: "text", placeholder: "Pickup Address" },
    { name: "delivery", type: "text", placeholder: "Delivery Address" },
    { name: "datetime", type: "datetime-local", placeholder: "Pickup & Delivery Date & Time" },
    { name: "instructions", type: "textarea", rows: 4, placeholder: "Special Instructions (Optional)" },
  ];

  return (
    <section className="relative py-24 min-h-screen bg-gradient-to-b from-blue-50 to-white overflow-hidden">
      <motion.h1
        className={`text-4xl md:text-5xl font-bold text-center mb-12 text-blue-800 ${patHand.className}`}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        Book Your Laundry
      </motion.h1>

      <form
        className="max-w-3xl mx-auto bg-white bg-opacity-95 backdrop-blur-md shadow-2xl p-8 md:p-12 flex flex-col gap-6"
        onSubmit={handleSubmit}
      >
        {fields.map((field, idx) => {
          const ref = useRef(null);
          const controls = useAnimation();
          const isInView = useInView(ref, { margin: "-100px 0px" });

          useEffect(() => {
            if (isInView) {
              controls.start({ opacity: 1, y: 0, transition: { duration: 0.6, delay: idx * 0.1 } });
            }
          }, [isInView, controls, idx]);

          return (
            <motion.div
              key={field.name}
              ref={ref}
              initial={{ opacity: 0, y: 20 }}
              animate={controls}
            >
              {field.type === "select" ? (
                <motion.select
                  name={field.name}
                  value={formData[field.name]}
                  onChange={handleChange}
                  required
                  whileFocus={{ scale: 1.02, boxShadow: "0 0 10px rgba(59,130,246,0.5)" }}
                  className="w-full border border-gray-400 text-gray-900 text-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 transition shadow-sm"
                >
                  <option value="" disabled className="text-gray-500">
                    {field.placeholder}
                  </option>
                  {field.options.map((opt, i) => (
                    <option key={i} value={opt.toLowerCase()} className="text-gray-900">
                      {opt}
                    </option>
                  ))}
                </motion.select>
              ) : field.type === "textarea" ? (
                <motion.textarea
                  name={field.name}
                  value={formData[field.name]}
                  onChange={handleChange}
                  rows={field.rows}
                  placeholder={field.placeholder}
                  whileFocus={{ scale: 1.02, boxShadow: "0 0 10px rgba(59,130,246,0.5)" }}
                  className="w-full border border-gray-400 text-gray-900 text-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 transition shadow-sm"
                />
              ) : (
                <motion.input
                  type={field.type || "text"}
                  name={field.name}
                  value={formData[field.name]}
                  onChange={handleChange}
                  placeholder={field.placeholder}
                  whileFocus={{ scale: 1.02, boxShadow: "0 0 10px rgba(59,130,246,0.5)" }}
                  className="w-full border border-gray-400 text-gray-900 text-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 transition shadow-sm"
                />
              )}
            </motion.div>
          );
        })}

        {status.message && (
          <motion.p
            className={`text-center font-semibold ${status.type === "success" ? "text-green-600" : "text-red-600"}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            {status.message}
          </motion.p>
        )}

        <motion.button
          type="submit"
          className="bg-blue-700 text-white px-6 py-3 font-semibold hover:bg-blue-800 transition shadow-md"
          whileHover={{ scale: 1.05, boxShadow: "0 5px 15px rgba(59,130,246,0.4)" }}
          whileTap={{ scale: 0.97 }}
        >
          Submit Booking
        </motion.button>
      </form>
    </section>
  );
}
