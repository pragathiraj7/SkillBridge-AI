import { Link } from "react-router-dom";
import { FaRobot } from "react-icons/fa";

function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-slate-950/70 backdrop-blur-xl border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-3">

          <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/30 hover:rotate-12 transition duration-300">
            <FaRobot className="text-white text-2xl" />
          </div>

          <div>
            <h1 className="text-3xl font-extrabold text-white">
              SkillBridge AI
            </h1>

            <p className="text-xs text-gray-400 -mt-1">
              AI Career Assistant
            </p>
          </div>

        </Link>

        {/* Navigation */}
        <div className="hidden md:flex items-center gap-10">

          <Link
            to="/"
            className="text-gray-300 hover:text-indigo-400 transition"
          >
            Home
          </Link>

          <a
            href="#features"
            className="text-gray-300 hover:text-indigo-400 transition"
          >
            Features
          </a>

          <a
            href="#roadmap"
            className="text-gray-300 hover:text-indigo-400 transition"
          >
            Roadmap
          </a>

          <a
            href="#contact"
            className="text-gray-300 hover:text-indigo-400 transition"
          >
            Contact
          </a>

        </div>

        {/* Buttons */}
        <div className="flex items-center gap-4">

          <Link
            to="/login"
            className="text-gray-300 hover:text-white transition font-medium"
          >
            Login
          </Link>

          <Link
            to="/register"
            className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:scale-105 transition duration-300 px-6 py-3 rounded-xl text-white font-semibold shadow-lg shadow-indigo-500/30"
          >
            Get Started
          </Link>

        </div>

      </div>
    </nav>
  );
}

export default Navbar;