import { motion } from "framer-motion";
import React from 'react';
import pic1 from '../assets/reserch.png'
import pic2 from '../assets/think.png'
import pic3 from '../assets/viaan.png'
import Footer from "./Footer";

const Projects = () => {

  const projects = [
    {
      title: "Research Bussiness",
      desc: "A fully responsive business website built with React.js and Tailwind CSS.",
      img: pic1,
      link: "https://resurch-bussiness.vercel.app/"
    },
    {
      title: "We Think Elastic",
      desc: "Modern responsive company website with animations and clean UI.",
      img: pic2,
      link: "https://we-think-elastic-by-deep.vercel.app/"
    },
    {
      title: "Vain Enterprise",
      desc: "Professional business portfolio website with responsive design.",
      img: pic3,
      link: "https://vain-enterprise.vercel.app/"
    },
  ]

  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >

        <section className="bg-gradient-to-b from-[#0F172A] via-[#111827] to-[#020617] py-24 px-6 min-h-screen">

          {/* Heading */}
          <motion.h2
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-bold text-center text-cyan-400 mb-16"
          >
            My Projects
          </motion.h2>

          {/* Grid */}
          <motion.div
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-6xl mx-auto"
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: {
                transition: {
                  staggerChildren: 0.2,
                },
              },
            }}
          >

            {projects.map((p, i) => (
              <motion.div
                key={i}
                variants={{
                  hidden: { opacity: 0, y: 50 },
                  visible: { opacity: 1, y: 0 },
                }}
                whileHover={{ y: -10 }}
                className="bg-[#1E293B] rounded-3xl shadow-lg overflow-hidden transition duration-300 flex flex-col hover:shadow-cyan-500/20 hover:shadow-2xl border border-cyan-500/10"
              >

                {/* Image */}
                <div className="relative overflow-hidden">

                  <motion.img
                    src={p.img}
                    className="w-full h-56 object-cover"
                    whileHover={{ scale: 1.08 }}
                    transition={{ duration: 0.4 }}
                  />

                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>

                  <h3 className="absolute bottom-5 left-5 text-white text-xl font-bold">
                    {p.title}
                  </h3>

                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-1">

                  <p className="text-gray-300 text-sm leading-7 mb-8">
                    {p.desc}
                  </p>

                  <div className="mt-auto">

                    <a
                      href={p.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full"
                    >

                      <motion.button
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.95 }}
                        className="w-full bg-cyan-500 hover:bg-cyan-600 text-white py-3 rounded-xl font-semibold transition duration-300 shadow-lg shadow-cyan-500/20"
                      >
                        Live Demo
                      </motion.button>

                    </a>

                  </div>

                </div>

              </motion.div>
            ))}

          </motion.div>

        </section>

      </motion.div>

      {/* -------- Footer -------- */}
      <Footer />
    </>
  )
}

export default Projects