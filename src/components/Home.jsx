import React from 'react'
import my from '../assets/mypic.jpeg'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { Link } from 'react-router-dom'
import { motion } from "framer-motion";
import ss1 from '../assets/reserch.png'
import ss2 from '../assets/think.png'
import ss3 from '../assets/viaan.png'
import Footer from './Footer';

const Home = () => {

  const projects = [
    {
      title: "Resurch Bussiness",
      desc: "A fully responsive business website built with React.js and Tailwind CSS.",
      img: ss1,
      link: "https://resurch-bussiness.vercel.app/"
    },
    {
      title: "We Think Elastic",
      desc: "Modern responsive company website with clean UI and animations.",
      img: ss2,
      link: "https://we-think-elastic-by-deep.vercel.app/"
    },
    {
      title: "Vain Enterprise",
      desc: "Professional business portfolio website with responsive layout.",
      img: ss3,
      link: "https://vain-enterprise.vercel.app/"
    },
  ]

  return (
    <div className="bg-[#0F172A]">

      {/* ---------------- Hero Section ---------------- */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative min-h-screen flex items-center justify-center px-6"
      >

        <div className="max-w-6xl w-full grid md:grid-cols-2 gap-12 items-center">

          {/* Left Image */}
          <div className="flex justify-center">
            <motion.img
              src={my}
              alt="profile"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="w-72 h-72 md:w-96 md:h-96 object-cover rounded-full border-4 border-cyan-400 shadow-2xl shadow-cyan-500/20"
            />
          </div>

          {/* Right Content */}
          <div className="text-white text-center md:text-left">

            <motion.h1
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-4xl md:text-6xl font-bold mb-4"
            >
              <span className="text-cyan-400">Hey, I'm </span>
              <span className="text-blue-400">Deep</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-lg md:text-xl mb-3 text-gray-300"
            >
              MERN Stack Developer & Next.js Enthusiast.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-md md:text-lg mb-8 text-gray-400 leading-7"
            >
              Crafting modern, responsive, and interactive web experiences
              using React, Node.js, Express, MongoDB, TypeScript, and Tailwind CSS.
            </motion.p>

            {/* Buttons */}
            <div className="flex flex-col md:flex-row gap-4 justify-center md:justify-start mb-8">

              <Link to="/projects">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  className="bg-cyan-500 text-white px-6 py-3 rounded-xl font-semibold hover:bg-cyan-600 transition duration-300 shadow-lg"
                >
                  View Projects
                </motion.button>
              </Link>

              <Link to="/contact">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  className="border border-cyan-400 text-cyan-400 px-6 py-3 rounded-xl font-semibold hover:bg-cyan-400 hover:text-black transition duration-300"
                >
                  Contact Me
                </motion.button>
              </Link>

            </div>

            {/* Social Icons */}
            <div className="flex gap-6 justify-center md:justify-start text-3xl">

              <a
                href="https://www.linkedin.com/in/deephirpara12/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaLinkedin className="cursor-pointer text-gray-300 hover:text-cyan-400 transition duration-300" />
              </a>

              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaGithub className="cursor-pointer text-gray-300 hover:text-cyan-400 transition duration-300" />
              </a>

            </div>

          </div>
        </div>

        {/* Down Arrow */}
        <div className="absolute bottom-6 text-cyan-400 text-3xl animate-bounce">
          ↓
        </div>

      </motion.div>

      {/* ---------------- Projects Section ---------------- */}
      <section className="bg-[#111827] py-20 px-6">

        <h2 className="text-4xl font-bold text-center text-cyan-400 mb-14">
          My Projects
        </h2>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">

          {projects.map((p, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -8 }}
              className="bg-[#1E293B] rounded-2xl shadow-lg overflow-hidden transition duration-300 flex flex-col hover:shadow-cyan-500/20 hover:shadow-2xl"
            >

              {/* Image */}
              <div className="relative overflow-hidden">

                <img
                  src={p.img}
                  alt={p.title}
                  className="w-full h-52 object-cover transition duration-500 hover:scale-110"
                />

                <h3 className="absolute bottom-4 left-4 text-white font-bold text-lg">
                  {p.title}
                </h3>

              </div>

              {/* Content */}
              <div className="p-6 flex flex-col flex-1">

                <p className="text-gray-300 text-sm leading-6 mb-6">
                  {p.desc}
                </p>

                <div className="mt-auto">

                  <a
                    href={p.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full"
                  >
                    <button className="w-full bg-cyan-500 text-white py-3 rounded-xl font-semibold hover:bg-cyan-600 transition duration-300">
                      Live Demo
                    </button>
                  </a>

                </div>

              </div>

            </motion.div>
          ))}

        </div>

      </section>

      {/* ---------------- Footer ---------------- */}
      <Footer />

    </div>
  )
}

export default Home