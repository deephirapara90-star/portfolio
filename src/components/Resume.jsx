import React from "react";
import my from "../assets/mypic.jpeg";
import resume from "../assets/resume.pdf";
import { motion } from "framer-motion";
import Footer from "./Footer";

const Resume = () => {
  const skillGroups = [
    {
      title: "Frontend",
      skills: [
        { name: "HTML", level: 95 },
        { name: "CSS", level: 95 },
        { name: "JavaScript", level: 80 },
        { name: "React", level: 95 },
        { name: "Tailwind CSS", level: 75 },
      ],
    },
    {
      title: "Backend",
      skills: [
        { name: "Node.js", level: 70 },
        { name: "Express.js", level: 68 },
      ],
    },
    {
      title: "Database",
      skills: [{ name: "MongoDB", level: 70 }],
    },
  ];

  return (
    <>
      <section className="min-h-screen bg-gradient-to-b from-[#0F172A] via-[#111827] to-[#020617] py-20 px-6 text-white">

        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold text-center text-cyan-400 mb-8"
        >
          My Resume
        </motion.h2>

        {/* Buttons */}
        <div className="flex flex-wrap justify-center gap-5 mb-14">

          <a
            href={resume}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-cyan-500 px-6 py-3 rounded-xl font-semibold hover:bg-cyan-600 transition duration-300 shadow-lg shadow-cyan-500/20"
          >
            View Resume
          </a>

          <a
            href={resume}
            download
            className="bg-[#1E293B] border border-cyan-500/20 px-6 py-3 rounded-xl font-semibold hover:bg-cyan-500 transition duration-300"
          >
            Download Resume
          </a>

        </div>

        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">

          {/* LEFT CARD */}
          <motion.div
            whileHover={{ y: -5 }}
            className="bg-[#1E293B] rounded-3xl p-8 shadow-xl border border-cyan-500/10"
          >

            {/* Profile */}
            <div className="text-center mb-8">

              <img
                src={my}
                className="w-24 h-24 rounded-full mx-auto mb-4 border-4 border-cyan-400 shadow-lg shadow-cyan-500/20"
                alt="profile"
              />

              <h3 className="font-bold text-2xl text-cyan-400">
                Deep Hirpara
              </h3>

              <p className="text-sm text-gray-400 mt-2">
                MERN Stack Developer
              </p>

            </div>

            {/* Skills */}
            <div className="space-y-6">

              {skillGroups.map((group, index) => (
                <div key={index}>

                  <h3 className="text-lg font-semibold text-cyan-400 mb-4">
                    {group.title}
                  </h3>

                  {group.skills.map((skill, i) => (
                    <div key={i} className="mb-4">

                      <div className="flex justify-between text-sm mb-1">
                        <span>{skill.name}</span>
                        <span className="text-gray-400">
                          {skill.level}%
                        </span>
                      </div>

                      <div className="w-full h-2 bg-[#0F172A] rounded-full overflow-hidden">

                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${skill.level}%` }}
                          transition={{ duration: 1 }}
                          className="h-2 rounded-full bg-cyan-500"
                        />

                      </div>

                    </div>
                  ))}

                </div>
              ))}

            </div>

            {/* Download Button */}
            <a
              href={resume}
              download
              className="block mt-8 text-center py-3 rounded-xl bg-cyan-500 hover:bg-cyan-600 transition duration-300 shadow-lg shadow-cyan-500/20 font-semibold"
            >
              Download Resume
            </a>

          </motion.div>

          {/* RIGHT SECTION */}
          <div className="md:col-span-2 space-y-8">

            {/* Experience */}
            <motion.div
              whileHover={{ y: -5 }}
              className="bg-[#1E293B] rounded-3xl p-8 shadow-xl border border-cyan-500/10"
            >

              <h3 className="font-bold text-2xl text-cyan-400 mb-5">
                Experience
              </h3>

              <p className="text-lg font-semibold text-white">
                MERN Stack Developer
              </p>

              <ul className="list-disc pl-5 text-gray-300 mt-4 space-y-3 leading-7">
                <li>
                  Developing full-stack applications using MongoDB, Express.js, React.js and Node.js
                </li>

                <li>
                  Building responsive modern UI with React and Tailwind CSS
                </li>

                <li>
                  Designing REST APIs and integrating backend services
                </li>
              </ul>

            </motion.div>

            {/* Education */}
            <motion.div
              whileHover={{ y: -5 }}
              className="bg-[#1E293B] rounded-3xl p-8 shadow-xl border border-cyan-500/10"
            >

              <h3 className="font-bold text-2xl text-cyan-400 mb-5">
                Education
              </h3>

              <p className="text-lg font-semibold">
                BCA (Bachelor of Computer Applications)
              </p>

              <p className="text-gray-400 mt-2">
                Completed
              </p>

            </motion.div>

            {/* Resume Preview */}
            <motion.div
              whileHover={{ y: -5 }}
              className="bg-[#1E293B] rounded-3xl p-6 shadow-xl border border-cyan-500/10"
            >

              <h3 className="font-bold text-2xl text-cyan-400 mb-5">
                Resume Preview
              </h3>

              <div className="overflow-hidden rounded-2xl border border-cyan-500/10">

                <iframe
                  src={resume}
                  className="w-full h-[500px]"
                  title="Resume Preview"
                ></iframe>

              </div>

            </motion.div>

          </div>

        </div>

      </section>

      {/* -------- Footer -------- */}
      <Footer />
    </>
  );
};

export default Resume;