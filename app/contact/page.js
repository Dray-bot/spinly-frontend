"use client";

import { useState, useRef, useEffect } from "react";
import { motion, useAnimation, useInView } from "framer-motion";
import { Patrick_Hand } from "next/font/google";

const patHand = Patrick_Hand({ weight: "400", subsets: ["latin"] });

export default function ContactPage() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState({ message: "", type: "" });

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ message: "", type: "" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const result = await res.json();
      if (!res.ok) throw new Error(result.error || "Failed to send message");
      setStatus({ message: "Message sent successfully!", type: "success" });
      setFormData({ name: "", email: "", message: "" });
    } catch (err) {
      setStatus({ message: err.message, type: "error" });
    }
  };

  const fields = [
    { name: "name", type: "text", placeholder: "Your Name" },
    { name: "email", type: "email", placeholder: "Your Email" },
    { name: "message", type: "textarea", rows: 6, placeholder: "Your Message" },
  ];

  return (
    <section className="py-24 bg-gray-50 min-h-screen">
      <motion.h1
        className={`text-4xl md:text-5xl font-bold text-center mb-12 text-blue-600 ${patHand.className}`}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        Contact Us
      </motion.h1>

      <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-12 px-4 md:px-0">
        {/* Left Panel - Contact Info */}
        <motion.div
          className="flex-1 bg-white shadow-lg rounded-lg p-8 flex flex-col gap-6"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className={`text-2xl font-bold mb-4 ${patHand.className} text-blue-600`}>Get in Touch</h2>
          <p className="text-gray-700">We are always here to help. Send us a message or reach out through any of the contacts below.</p>

          <div className="flex flex-col gap-4 mt-6">
            <div className="flex items-center gap-3">
              <span className="text-blue-600 font-semibold">📞</span>
              <p className="text-gray-800">+1 979-555-1234</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-blue-600 font-semibold">✉️</span>
              <p className="text-gray-800">info@laundryservice.com</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-blue-600 font-semibold">📍</span>
              <p className="text-gray-800">Bryan, College Station, Texas, USA</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-blue-600 font-semibold">⏰</span>
              <p className="text-gray-800">Mon - Sat: 8:00am - 6:00pm</p>
            </div>
          </div>
        </motion.div>

        {/* Right Panel - Contact Form & Map */}
        <div className="flex-1 flex flex-col gap-6">
          <form
            className="bg-white p-8 rounded-lg shadow-lg flex flex-col gap-6"
            onSubmit={handleSubmit}
          >
            {fields.map((field, idx) => {
              const ref = useRef(null);
              const controls = useAnimation();
              const isInView = useInView(ref, { margin: "-100px 0px" });

              useEffect(() => {
                if (isInView) controls.start({ opacity: 1, y: 0, transition: { duration: 0.6, delay: idx * 0.1 } });
              }, [isInView, controls, idx]);

              return (
                <motion.div
                  key={field.name}
                  ref={ref}
                  initial={{ opacity: 0, y: 20 }}
                  animate={controls}
                >
                  {field.type === "textarea" ? (
                    <textarea
                      name={field.name}
                      value={formData[field.name]}
                      onChange={handleChange}
                      rows={field.rows}
                      placeholder={field.placeholder}
                      className="w-full border border-gray-400 text-gray-900 text-lg px-4 py-3 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 transition shadow-sm"
                      required
                    />
                  ) : (
                    <input
                      type={field.type}
                      name={field.name}
                      value={formData[field.name]}
                      onChange={handleChange}
                      placeholder={field.placeholder}
                      className="w-full border border-gray-400 text-gray-900 text-lg px-4 py-3 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 transition shadow-sm"
                      required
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
              className="bg-blue-600 text-white px-6 py-3 font-semibold hover:bg-blue-700 transition shadow-md rounded-md"
              whileHover={{ scale: 1.05, boxShadow: "0 5px 15px rgba(59,130,246,0.4)" }}
              whileTap={{ scale: 0.97 }}
            >
              Send Message
            </motion.button>
          </form>

          {/* Map */}
          <motion.div
            className="h-80 w-full rounded-lg overflow-hidden shadow-lg"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <iframe
              title="Bryan College Station Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3458.123456789!2d-96.3677!3d30.6279!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8646b7a0b1234567%3A0xabcdef1234567890!2sBryan%2C%20College%20Station%2C%20Texas%2C%20USA!5e0!3m2!1sen!2sus!4v1694771111111!5m2!1sen!2sus"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
