import React from "react";
import { Link } from "react-router-dom";
import {
  FaLinkedin,
  FaGithub,
  FaTwitter,
  FaEnvelope,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-[#020617] via-[#0F172A] to-[#111827] text-gray-300 pt-16 pb-6 px-6 border-t border-cyan-500/20">

      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-10">

        {/* Left */}
        <div>
          <h2 className="text-2xl font-bold text-cyan-400 mb-4">
            Deep Hirpara
          </h2>

          <p className="text-sm leading-7 mb-4 text-gray-400">
            MERN Stack Developer & Next.js Enthusiast.
            Crafting modern responsive web experiences
            with clean UI and interactive animations.
          </p>

          <div className="flex gap-5 text-2xl">

            <a
              href="https://www.linkedin.com/in/deephirpara12/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaLinkedin className="cursor-pointer text-gray-400 hover:text-cyan-400 transition duration-300" />
            </a>

            <a
              href="https://github.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaGithub className="cursor-pointer text-gray-400 hover:text-cyan-400 transition duration-300" />
            </a>

            <FaTwitter className="cursor-pointer text-gray-400 hover:text-cyan-400 transition duration-300" />

            <FaEnvelope className="cursor-pointer text-gray-400 hover:text-cyan-400 transition duration-300" />

          </div>
        </div>

        {/* Middle */}
        <div>
          <h2 className="text-xl font-semibold text-cyan-400 mb-4">
            Quick Links
          </h2>

          <ul className="space-y-3 text-gray-400">

            <li>
              <Link
                to="/"
                className="hover:text-cyan-400 transition duration-300"
              >
                Home
              </Link>
            </li>

            <li>
              <Link
                to="/about"
                className="hover:text-cyan-400 transition duration-300"
              >
                About
              </Link>
            </li>

            <li>
              <Link
                to="/projects"
                className="hover:text-cyan-400 transition duration-300"
              >
                Projects
              </Link>
            </li>

            <li>
              <Link
                to="/contact"
                className="hover:text-cyan-400 transition duration-300"
              >
                Contact
              </Link>
            </li>

          </ul>
        </div>

        {/* Right */}
        <div>
          <h2 className="text-xl font-semibold text-cyan-400 mb-4">
            Get in Touch
          </h2>

          <p className="text-sm mb-6 text-gray-400 leading-7">
            Have a project in mind or just want to say hi?
            Let’s build something amazing together.
          </p>

          <Link to="/contact">
            <button className="w-full bg-cyan-500 py-3 rounded-xl text-white font-semibold hover:bg-cyan-600 transition duration-300 shadow-lg shadow-cyan-500/20">
              Contact me
            </button>
          </Link>
        </div>

      </div>

      {/* Bottom */}
      <div className="border-t border-cyan-500/20 mt-10 pt-6 text-center text-sm text-gray-500">
        © 2026 Deep Hirpara. All rights reserved.
      </div>

    </footer>
  );
};

export default Footer;