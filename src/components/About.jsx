import React from "react";
import my from "../assets/mypic.jpeg";
import { motion } from "framer-motion";

import {
  FaReact,
  FaNodeJs,
  FaHtml5,
  FaCss3Alt,
  FaJs,
} from "react-icons/fa";

import {
  SiMongodb,
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
  SiExpress,
} from "react-icons/si";

import Footer from "./Footer";

const About = () => {
  return (
    <>
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="bg-gradient-to-b from-[#0F172A] via-[#111827] to-[#020617] py-20 px-6 text-white"
      >

        {/* -------- About Me -------- */}
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-14 items-center mb-24">

          {/* Image */}
          <div className="flex justify-center">

            <motion.img
              whileHover={{ scale: 1.05 }}
              src={my}
              alt="profile"
              className="w-64 h-64 md:w-80 md:h-80 rounded-full object-cover border-4 border-cyan-400 shadow-2xl shadow-cyan-500/20"
            />

          </div>

          {/* Content */}
          <div>

            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-cyan-400">
              About Me
            </h2>

            <p className="text-lg text-gray-300 leading-8">
              Hi! I’m{" "}
              <span className="text-cyan-400 font-semibold">
                Deep Hirpara
              </span>
              , a MERN Stack Developer and Next.js enthusiast.
              I build modern, responsive and interactive web
              experiences that help businesses grow online.
            </p>

            <p className="text-gray-400 mt-5 leading-7">
              I love creating clean UI designs, smooth animations,
              and scalable full-stack applications using modern
              technologies like React.js, Node.js, Express.js,
              MongoDB, Tailwind CSS and TypeScript.
            </p>

          </div>

        </div>

        {/* -------- Skills -------- */}
        <div className="max-w-6xl mx-auto">

          <h2 className="text-4xl md:text-5xl font-bold text-center text-cyan-400 mb-14">
            My Skills
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">

            {/* Skill Card */}
            <div className="bg-[#1E293B] rounded-2xl shadow-lg p-6 text-center hover:-translate-y-2 transition duration-300 hover:shadow-cyan-500/20">

              <FaReact className="text-5xl mx-auto text-cyan-400 mb-4" />

              <p className="font-semibold text-gray-200">
                React
              </p>

            </div>

            <div className="bg-[#1E293B] rounded-2xl shadow-lg p-6 text-center hover:-translate-y-2 transition duration-300 hover:shadow-cyan-500/20">

              <FaNodeJs className="text-5xl mx-auto text-green-500 mb-4" />

              <p className="font-semibold text-gray-200">
                Node.js
              </p>

            </div>

            <div className="bg-[#1E293B] rounded-2xl shadow-lg p-6 text-center hover:-translate-y-2 transition duration-300 hover:shadow-cyan-500/20">

              <FaJs className="text-5xl mx-auto text-yellow-400 mb-4" />

              <p className="font-semibold text-gray-200">
                JavaScript
              </p>

            </div>

            <div className="bg-[#1E293B] rounded-2xl shadow-lg p-6 text-center hover:-translate-y-2 transition duration-300 hover:shadow-cyan-500/20">

              <FaHtml5 className="text-5xl mx-auto text-orange-500 mb-4" />

              <p className="font-semibold text-gray-200">
                HTML5
              </p>

            </div>

            <div className="bg-[#1E293B] rounded-2xl shadow-lg p-6 text-center hover:-translate-y-2 transition duration-300 hover:shadow-cyan-500/20">

              <FaCss3Alt className="text-5xl mx-auto text-blue-500 mb-4" />

              <p className="font-semibold text-gray-200">
                CSS3
              </p>

            </div>

            <div className="bg-[#1E293B] rounded-2xl shadow-lg p-6 text-center hover:-translate-y-2 transition duration-300 hover:shadow-cyan-500/20">

              <SiNextdotjs className="text-5xl mx-auto text-white mb-4" />

              <p className="font-semibold text-gray-200">
                Next.js
              </p>

            </div>

            <div className="bg-[#1E293B] rounded-2xl shadow-lg p-6 text-center hover:-translate-y-2 transition duration-300 hover:shadow-cyan-500/20">

              <SiTypescript className="text-5xl mx-auto text-blue-400 mb-4" />

              <p className="font-semibold text-gray-200">
                TypeScript
              </p>

            </div>

            <div className="bg-[#1E293B] rounded-2xl shadow-lg p-6 text-center hover:-translate-y-2 transition duration-300 hover:shadow-cyan-500/20">

              <SiTailwindcss className="text-5xl mx-auto text-cyan-400 mb-4" />

              <p className="font-semibold text-gray-200">
                Tailwind CSS
              </p>

            </div>

            <div className="bg-[#1E293B] rounded-2xl shadow-lg p-6 text-center hover:-translate-y-2 transition duration-300 hover:shadow-cyan-500/20">

              <SiExpress className="text-5xl mx-auto text-gray-300 mb-4" />

              <p className="font-semibold text-gray-200">
                Express.js
              </p>

            </div>

            <div className="bg-[#1E293B] rounded-2xl shadow-lg p-6 text-center hover:-translate-y-2 transition duration-300 hover:shadow-cyan-500/20">

              <SiMongodb className="text-5xl mx-auto text-green-500 mb-4" />

              <p className="font-semibold text-gray-200">
                MongoDB
              </p>

            </div>

          </div>

          {/* Button */}
          <div className="text-center mt-14">

            <button className="bg-cyan-500 text-white px-10 py-3 rounded-xl font-semibold hover:bg-cyan-600 transition duration-300 shadow-lg shadow-cyan-500/20">
              Contact Me
            </button>

          </div>

        </div>

      </motion.section>

      {/* -------- Footer -------- */}
      <Footer />
    </>
  );
};

export default About;