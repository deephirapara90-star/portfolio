import { motion } from "framer-motion";
import React from 'react';
import pic1 from '../assets/reserch.png'
import pic2 from '../assets/think.png'
import pic3 from '../assets/viaan.png'

const Projects = () => {

  const projects = [
    {
      title: "Resurch Bussiness",
      desc: "A fully responsive personal portfolio built with React.js and Tailwind CSS.",
      img: pic1,
      link: "https://resurch-bussiness.vercel.app/"
    },
    {
      title: "We Think Elastic",
      desc: "Ice cream shop website built with HTML, CSS and JavaScript.",
      img: pic2,
      link: "https://we-think-elastic-by-deep.vercel.app/"
    },
    {
      title: "Vain Enterprise",
      desc: "Food portfolio built with React.js and Tailwind CSS.",
      img: pic3,
      link: "https://vain-enterprise.vercel.app/"
    },
  ]

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      <section className="bg-white py-30 px-6">

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold text-center text-indigo-500 mb-12"
        >
          My Projects
        </motion.h2>

        {/* Grid */}
        <motion.div
          className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto"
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
              whileHover={{ scale: 1.05 }}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition"
            >

              {/* Image */}
              <div className="relative overflow-hidden">
                <motion.img
                  src={p.img}
                  className="w-full h-52 object-cover"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.4 }}
                />
                <h3 className="absolute bottom-4 left-4 text-white font-semibold">
                  {p.title}
                </h3>
              </div>

              {/* Content */}
              <div className="p-6">
                <p className="text-gray-600 text-sm mb-6">{p.desc}</p>

                <div className="flex gap-4">
                  <a href={p.link} target="_blank" rel="noopener noreferrer" className='w-full'>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="w-full bg-gradient-to-r from-indigo-500 to-purple-500 text-white py-2 rounded-lg"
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
  )
}

export default Projects