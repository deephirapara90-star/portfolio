import React from 'react'
import my from '../assets/mypic.jpeg'
import { FaGithub, FaLinkedin, FaTwitter, FaEnvelope } from 'react-icons/fa'
import { Link } from 'react-router-dom'
import { motion } from "framer-motion";
import ss1 from '../assets/reserch.png'
import ss2 from '../assets/think.png'
import ss3 from '../assets/viaan.png'

const Home = () => {

  const projects = [
    {
      title: "Resurch Bussiness",
      desc: "A fully responsive personal portfolio built with React.js and Tailwind CSS.",
      img: ss1 ,
      link: "https://resurch-bussiness.vercel.app/"
    },
    {
      title: "We Think Elastic",
      desc: "Ice cream shop website built with HTML, CSS and JavaScript.",
      img: ss2 ,
      link: "https://we-think-elastic-by-deep.vercel.app/"
    },
    {
      title: "Vain Enterprise",
      desc: "Food portfolio built with React.js and Tailwind CSS.",
      img: ss3 ,
      link: "https://vain-enterprise.vercel.app/"
    },

  ]

  return (
    <div>

      {/*----------- hero session------- */}
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="min-h-screen flex items-center justify-center bg-black px-6">

        <div className="max-w-6xl w-full grid md:grid-cols-2 gap-10 items-center">

          {/* Left Image */}
          <div className="flex justify-center">
            <motion.img
              src={my}
              alt="profile"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="w-72 h-72 md:w-96 md:h-96 object-cover rounded-full border-4 border-white shadow-lg"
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
              <span className="text-yellow-400">Hey, I'm</span>{" "}
              <span className="text-pink-400">Deep</span>
            </motion.h1>

            <motion.p initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="text-lg md:text-xl mb-2">
              MERN Stack Developer & Next.js Enthusiast.
            </motion.p>

            <motion.p initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="text-md md:text-lg mb-6">
              Crafting modern, responsive, and interactive web experiences
              using React, Node.js, Express, MongoDB, TypeScript, and Tailwind CSS.
            </motion.p>

            {/* Buttons */}
            <div className="flex flex-col md:flex-row gap-4 justify-center md:justify-start mb-6">
              <Link to="/projects">
                <motion.button initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="bg-white text-blue-600 px-6 py-2 rounded-lg font-semibold hover:bg-blue-600 hover:text-white transition duration-300">
                  View Projects
                </motion.button>
              </Link>

              <Link to="/contact">
                <motion.button initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="bg-white text-blue-600 px-6 py-2 rounded-lg font-semibold hover:bg-blue-600 hover:text-white transition duration-300">
                  Contact Me
                </motion.button>
              </Link>
            </div>

            {/* Social Icons */}
            <div className="flex gap-6 justify-center md:justify-start text-2xl">
              <FaLinkedin className="cursor-pointer hover:text-gray-300" />
              <FaGithub className="cursor-pointer hover:text-gray-300" />
              <FaTwitter className="cursor-pointer hover:text-gray-300" />
            </div>

          </div>
        </div>

        {/* Down Arrow */}
        <div className="absolute bottom-6 text-white text-2xl animate-bounce">
          ↓
        </div>
      </motion.div>

      {/* -----------project session-------- */}

      <section className="bg-gray-100 py-16 px-6">

        <h2 className="text-4xl font-bold text-center text-indigo-500 mb-12">
          My Projects
        </h2>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">

          {projects.map((p, i) => (
            <div key={i} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition">

              {/* Image */}
              <div className="relative">
                <img src={p.img} className="w-full h-52 object-cover transform transition duration-500 hover:scale-110" />
                <h3 className="absolute bottom-4 left-4 text-white font-semibold">
                  {p.title}
                </h3>
              </div>

              {/* Content */}
              <div className="p-6">
                <p className="text-gray-600 text-sm mb-6">{p.desc}</p>

                <div className="flex gap-4">
                  <a href={p.link} target="_blank" rel="noopener noreferrer" className='w-full'>
                    <button className="w-full flex-1 bg-gradient-to-r from-indigo-500 to-purple-500 text-white py-2 rounded-lg hover:opacity-90 ">
                      Live Demo
                    </button>
                  </a>
                </div>
              </div>

            </div>
          ))}

        </div>
      </section>

      {/*------------ footer session---------- */}
      <footer className="bg-[#0b1a2b] text-gray-300 pt-16 pb-6 px-6">

        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-10">

          {/* Left */}
          <div>
            <h2 className="text-2xl font-bold text-indigo-400 mb-4">
              Deep Hirpara
            </h2>
            <p className="text-sm leading-6 mb-4">
              MERN Stack Developer & Next.js Enthusiast. Crafting modern,
              responsive, and interactive web experiences.
            </p>

            <div className="flex gap-4 text-xl">
              <FaLinkedin className="cursor-pointer hover:text-white" />
              <FaGithub className="cursor-pointer hover:text-white" />
              <FaTwitter className="cursor-pointer hover:text-white" />
              <FaEnvelope className="cursor-pointer hover:text-white" />
            </div>
          </div>

          {/* Middle */}
          <div>
            <h2 className="text-xl font-semibold text-indigo-400 mb-4">
              Quick Links
            </h2>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="hover:text-white">Home</Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white">About</Link>
              </li>
              <li>
                <Link to="/projects" className="hover:text-white">Projects</Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white">Contact</Link>
              </li>
            </ul>
          </div>

          {/* Right */}
          <div>
            <h2 className="text-xl font-semibold text-indigo-400 mb-4">
              Get in Touch
            </h2>
            <p className="text-sm mb-6">
              Have a project in mind or just want to say hi? Send me a message!
            </p>

            <button className="w-full bg-gradient-to-r from-indigo-500 to-purple-600 py-3 rounded-lg text-white font-semibold hover:opacity-90">
              Contact Me
            </button>
          </div>

        </div>

        {/* Bottom */}
        <div className="border-t border-gray-700 mt-10 pt-6 text-center text-sm">
          © 2026 Prins Usadadiya. All rights reserved.
        </div>
      </footer>


    </div>
  )
}

export default Home