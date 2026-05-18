import React, { useState } from "react";
import emailjs from "@emailjs/browser";
import { motion } from "framer-motion";
import Footer from "./Footer";

const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    emailjs.send(
      "service_v97hmon",
      "template_pqlkaar",
      {
        name: form.name,
        email: form.email,
        message: form.message,
      },
      "4lias2BXXZIkkS7AL"
    )
      .then((res) => {
        console.log("SUCCESS", res);
        alert("Message Sent ✅");
        setForm({ name: "", email: "", message: "" });
      })
      .catch((err) => {
        console.log("FAILED", err);
        alert("Error: " + err.text);
      });
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="min-h-screen flex items-center justify-center bg-gradient-to-b from-[#0F172A] via-[#111827] to-[#020617] px-6 py-20"
      >

        <motion.div
          whileHover={{ y: -5 }}
          className="bg-[#1E293B] border border-cyan-500/10 backdrop-blur-xl p-10 rounded-3xl shadow-2xl shadow-cyan-500/10 w-full max-w-lg"
        >

          {/* Heading */}
          <h1 className="text-4xl md:text-5xl font-bold text-center mb-10 text-cyan-400">
            Contact Me
          </h1>

          {/* Form */}
          <form className="space-y-6" onSubmit={handleSubmit}>

            {/* Name */}
            <div>
              <label className="block mb-2 text-gray-300 font-medium">
                Your Name
              </label>

              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Enter your name"
                className="w-full p-4 rounded-xl bg-[#0F172A] border border-cyan-500/10 text-white placeholder-gray-500 outline-none focus:border-cyan-400 transition duration-300"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block mb-2 text-gray-300 font-medium">
                Your Email
              </label>

              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Enter your email"
                className="w-full p-4 rounded-xl bg-[#0F172A] border border-cyan-500/10 text-white placeholder-gray-500 outline-none focus:border-cyan-400 transition duration-300"
              />
            </div>

            {/* Message */}
            <div>
              <label className="block mb-2 text-gray-300 font-medium">
                Your Message
              </label>

              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="Write your message..."
                rows="5"
                className="w-full p-4 rounded-xl bg-[#0F172A] border border-cyan-500/10 text-white placeholder-gray-500 outline-none focus:border-cyan-400 transition duration-300 resize-none"
              ></textarea>
            </div>

            {/* Button */}
            <button
              type="submit"
              className="w-full py-4 rounded-xl text-white font-semibold bg-cyan-500 hover:bg-cyan-600 shadow-lg shadow-cyan-500/20 transition duration-300"
            >
              Send Message
            </button>

          </form>

        </motion.div>

      </motion.div>

      {/* -------- Footer -------- */}
      <Footer />
    </>
  );
};

export default Contact;