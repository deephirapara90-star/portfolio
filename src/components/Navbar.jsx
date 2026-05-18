import React, { useState } from "react";
import { Link } from "react-router-dom";
import { HiMenuAlt3, HiX } from "react-icons/hi";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-[#0F172A]/80 backdrop-blur-lg border-b border-cyan-500/10 shadow-lg">

      <div className="max-w-7xl mx-auto px-6 md:px-10 py-4 flex justify-between items-center">

        {/* Logo */}
        <Link to="/">
          <h1 className="text-2xl font-bold text-cyan-400 tracking-wide">
            Deep Hirpara
          </h1>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8 text-gray-300 font-medium">

          <Link
            to="/"
            className="hover:text-cyan-400 transition duration-300"
          >
            Home
          </Link>

          <Link
            to="/about"
            className="hover:text-cyan-400 transition duration-300"
          >
            About
          </Link>

          <Link
            to="/projects"
            className="hover:text-cyan-400 transition duration-300"
          >
            Projects
          </Link>

          <Link
            to="/resume"
            className="hover:text-cyan-400 transition duration-300"
          >
            Resume
          </Link>

          <Link
            to="/contact"
            className="hover:text-cyan-400 transition duration-300"
          >
            Contact
          </Link>

        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden text-white text-3xl">

          <button onClick={() => setOpen(!open)}>

            {open ? <HiX /> : <HiMenuAlt3 />}

          </button>

        </div>

      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-[#111827] border-t border-cyan-500/10 px-6 py-6 flex flex-col space-y-5 text-gray-300 font-medium">

          <Link
            to="/"
            onClick={() => setOpen(false)}
            className="hover:text-cyan-400 transition duration-300"
          >
            Home
          </Link>

          <Link
            to="/about"
            onClick={() => setOpen(false)}
            className="hover:text-cyan-400 transition duration-300"
          >
            About
          </Link>

          <Link
            to="/projects"
            onClick={() => setOpen(false)}
            className="hover:text-cyan-400 transition duration-300"
          >
            Projects
          </Link>

          <Link
            to="/resume"
            onClick={() => setOpen(false)}
            className="hover:text-cyan-400 transition duration-300"
          >
            Resume
          </Link>

          <Link
            to="/contact"
            onClick={() => setOpen(false)}
            className="hover:text-cyan-400 transition duration-300"
          >
            Contact
          </Link>

        </div>
      )}

    </nav>
  );
};

export default Navbar;