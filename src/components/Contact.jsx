import React, { useState } from "react";
import emailjs from "@emailjs/browser";
import { motion } from "framer-motion";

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
      "service_v97hmon",     // Service ID
      "template_pqlkaar",    // Template ID
      {
        name: form.name,
        email: form.email,
        message: form.message,
      },
      "4lias2BXXZIkkS7AL"    // ✅ Public Key (ADD કરી દીધું)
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
    <motion.div
  initial={{ opacity: 0, y: 50 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8 }} className="min-h-screen flex items-center justify-center bg-black px-6">
      <div className="bg-white/20 backdrop-blur-lg p-10 rounded-3xl shadow-2xl w-[400px] md:w-[500px]">

        <h1 className="text-4xl font-bold text-center mb-8 bg-gradient-to-r from-orange-400 to-pink-500 bg-clip-text text-transparent">
          Contact Me
        </h1>

        <form className="space-y-6" onSubmit={handleSubmit}>

          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Your Name"
            className="w-full p-4 rounded-xl bg-white/40 placeholder-white text-white outline-none"
          />

          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Your Email"
            className="w-full p-4 rounded-xl bg-white/40 placeholder-white text-white outline-none"
          />

          <textarea
            name="message"
            value={form.message}
            onChange={handleChange}
            placeholder="Your Message"
            rows="4"
            className="w-full p-4 rounded-xl bg-white/40 placeholder-white text-white outline-none"
          ></textarea>

          <button
            type="submit"
            className="w-full py-4 rounded-full text-white font-semibold bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-600 shadow-lg hover:scale-105 transition duration-300"
          >
            Send Message
          </button>

        </form>
      </div>
    </motion.div>
  );
};

export default Contact;