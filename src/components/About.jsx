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

const About = () => {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="bg-gray-100 py-16 px-6">

      {/* -------- About Me -------- */}
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center mb-16">

        {/* Image */}
        <div className="flex justify-center">
          <img
            src={my}
            alt="profile"
            className="w-64 h-64 md:w-80 md:h-80 rounded-full object-cover shadow-lg"
          />
        </div>

        {/* Content */}
        <div>
          <h2 className="text-4xl font-bold mb-4">About Me</h2>

          <p className="text-lg text-gray-700 leading-7">
            Hi! I’m <span className="text-indigo-600 font-semibold">Deep Hirpara</span>, 
            a MERN Stack Developer and Next.js enthusiast. I build 
            <span className="text-indigo-600"> interactive and responsive web experiences</span> 
            that companies love.
          </p>
        </div>
      </div>


      {/* -------- Skills -------- */}
      <div className="max-w-6xl mx-auto">

        <h2 className="text-4xl font-bold text-indigo-600 mb-10">
          My Skills
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">

          {/* Skill Card */}
          <div className="bg-white rounded-xl shadow-md p-6 text-center hover:shadow-lg transition">
            <FaReact className="text-4xl mx-auto text-cyan-500 mb-3" />
            <p className="font-semibold">React</p>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 text-center hover:shadow-lg transition">
            <FaNodeJs className="text-4xl mx-auto text-green-600 mb-3" />
            <p className="font-semibold">Node.js</p>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 text-center hover:shadow-lg transition">
            <FaJs className="text-4xl mx-auto text-yellow-500 mb-3" />
            <p className="font-semibold">JavaScript</p>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 text-center hover:shadow-lg transition">
            <FaHtml5 className="text-4xl mx-auto text-orange-500 mb-3" />
            <p className="font-semibold">HTML5</p>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 text-center hover:shadow-lg transition">
            <FaCss3Alt className="text-4xl mx-auto text-blue-500 mb-3" />
            <p className="font-semibold">CSS3</p>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 text-center hover:shadow-lg transition">
            <SiNextdotjs className="text-4xl mx-auto mb-3" />
            <p className="font-semibold">Next.js</p>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 text-center hover:shadow-lg transition">
            <SiTypescript className="text-4xl mx-auto text-blue-600 mb-3" />
            <p className="font-semibold">TypeScript</p>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 text-center hover:shadow-lg transition">
            <SiTailwindcss className="text-4xl mx-auto text-cyan-500 mb-3" />
            <p className="font-semibold">Tailwind CSS</p>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 text-center hover:shadow-lg transition">
            <SiExpress className="text-4xl mx-auto mb-3" />
            <p className="font-semibold">Express.js</p>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 text-center hover:shadow-lg transition">
            <SiMongodb className="text-4xl mx-auto text-green-600 mb-3" />
            <p className="font-semibold">MongoDB</p>
          </div>

        </div>

        {/* Button */}
        <div className="text-center mt-12">
          <button className="bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-600 text-white px-8 py-3 rounded-lg font-semibold hover:opacity-90">
            Contact Me
          </button>
        </div>

      </div>
    </motion.section>
  );
};

export default About;