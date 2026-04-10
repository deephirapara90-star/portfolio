import React from "react";
import my from "../assets/mypic.jpeg";
import resume from "../assets/resume.pdf";
import { motion } from "framer-motion";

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
    <section className="min-h-screen bg-black py-16 px-6 text-white">

      {/* Title */}
      <h2 className="text-3xl font-bold text-center mb-6">
        My Resume
      </h2>

      {/* Buttons */}
      <div className="flex justify-center gap-4 mb-10">
        <a
          href={resume}
          target="_blank"
          className="bg-purple-500 px-5 py-2 rounded-lg hover:bg-purple-600"
        >
          View Resume
        </a>

        <a
          href={resume}
          download
          className="bg-pink-500 px-5 py-2 rounded-lg hover:bg-pink-600"
        >
          Download
        </a>
      </div>

      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6">

        {/* LEFT CARD */}
        <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 shadow-lg">

          <div className="text-center mb-6">
            <img
              src={my}
              className="w-20 h-20 rounded-full mx-auto mb-3"
              alt="profile"
            />
            <h3 className="font-bold">Deep Hirpara</h3>
            <p className="text-sm">MERN Stack Developer</p>
          </div>

          {/* Skills */}
          <div className="space-y-4 text-sm">
            {skillGroups.map((group, index) => (
              <div key={index}>
                <h3 className="text-sm font-semibold text-white/80 mb-3">
                  {group.title}
                </h3>

                {group.skills.map((skill, i) => (
                  <div key={i} className="mb-3">
                    <div className="flex justify-between text-sm">
                      <span>{skill.name}</span>
                      <span className="text-gray-200">
                        {skill.level}%
                      </span>
                    </div>

                    <div className="w-full h-2 bg-white/20 rounded-full mt-1 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${skill.level}%` }}
                        transition={{ duration: 1 }}
                        className="h-2 rounded-full bg-gradient-to-r from-emerald-400 via-teal-400 to-lime-400"
                      />
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>

          {/* Button */}
          <a
            href={resume}
            download
            className="block mt-6 text-center py-2 rounded-lg bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 transition shadow-lg"
          >
            Download Resume
          </a>
        </div>


        {/* RIGHT SECTION */}
        <div className="md:col-span-2 space-y-6">

          {/* Experience */}
          <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 shadow-lg">
            <h3 className="font-bold mb-3">Experience</h3>
            <p className="text-sm font-semibold">
              MERN Stack Developer
            </p>
            <ul className="list-disc pl-5 text-sm mt-2 space-y-1">
              <li>Developing full-stack apps using MongoDB, Express, React, Node</li>
              <li>Building responsive UI with React and Tailwind CSS</li>
              <li>Designing REST APIs</li>
            </ul>
          </div>

          {/* Education */}
          <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 shadow-lg">
            <h3 className="font-bold mb-3">Education</h3>

            <p className="text-sm font-semibold">
              BCA (Bachelor of Computer Applications)
            </p>
            <p className="text-xs mb-3">Completed</p>
          </div>

          {/* Resume Preview */}
          <div className="bg-white rounded-xl p-4 shadow-lg text-black">
            <div className="h-64 bg-gray-200 rounded flex items-center justify-center">
              {/* Resume Preview Here */}
              <iframe src={resume} className="w-full h-[250px]" ></iframe>
            </div>
          </div>

        </div>

      </div>

    </section>
  );
};

export default Resume;
