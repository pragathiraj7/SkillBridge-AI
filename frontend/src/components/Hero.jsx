import { FaRobot, FaCheckCircle, FaFileAlt } from "react-icons/fa";

function Hero() {
  return (
    <section className="relative overflow-hidden min-h-screen flex items-center bg-slate-950 pt-28">

      {/* Background Glow */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-indigo-600/20 blur-[180px] rounded-full"></div>

      <div className="absolute bottom-10 right-10 w-96 h-96 bg-purple-500/10 blur-[150px] rounded-full"></div>

      
<div className="relative z-10 max-w-7xl mx-auto px-6 grid lg:grid-cols-[1.25fr_0.75fr] gap-16 items-center">
        {/* LEFT SIDE */}
        <div className="max-w-2xl">

          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 text-indigo-300 text-sm font-semibold uppercase tracking-widest mb-8">
            🚀 AI Powered Career Platform
          </div>

          {/* Heading */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight text-white">

            Launch Your

            <br />

            <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-blue-400 bg-clip-text text-transparent">
              Tech Career
            </span>{" "}

            with AI

          </h1>

          {/* Description */}
          <p className="mt-8 text-lg md:text-xl text-gray-400 leading-9 max-w-2xl">
            Analyze your resume, discover missing skills, practice interviews,
            receive an ATS score, and generate a personalized roadmap to land
            your dream tech job.
          </p>

          {/* Buttons */}
          <div className="mt-12 flex flex-wrap gap-5">

            <button className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:scale-105 transition duration-300 px-10 py-4 rounded-xl text-white font-semibold shadow-lg shadow-indigo-500/30">
              Analyze Resume
            </button>

            <button className="border border-slate-700 hover:border-indigo-500 hover:bg-slate-900 transition duration-300 px-10 py-4 rounded-xl text-white font-semibold">
              Explore Features
            </button>

          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mt-16">

            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 text-center hover:border-indigo-500 hover:scale-105 transition">
              <h2 className="text-4xl font-bold text-indigo-400">5000+</h2>
              <p className="text-gray-400 mt-2">Students</p>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 text-center hover:border-indigo-500 hover:scale-105 transition">
              <h2 className="text-4xl font-bold text-indigo-400">95%</h2>
              <p className="text-gray-400 mt-2">ATS Score</p>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 text-center hover:border-indigo-500 hover:scale-105 transition">
              <h2 className="text-4xl font-bold text-indigo-400">50+</h2>
              <p className="text-gray-400 mt-2">Career Paths</p>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 text-center hover:border-indigo-500 hover:scale-105 transition">
              <h2 className="text-4xl font-bold text-indigo-400">24/7</h2>
              <p className="text-gray-400 mt-2">AI Support</p>
            </div>

          </div>

        </div>

        {/* RIGHT SIDE */}
        <div className="hidden lg:flex justify-end">

          <div className="bg-slate-900/80 backdrop-blur-xl border border-slate-800 rounded-3xl p-8 w-full max-w-[430px] shadow-2xl shadow-indigo-500/20">

            <div className="flex items-center gap-4 mb-8">

              <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/30">
                <FaRobot className="text-white text-3xl" />
              </div>

              <div>

                <h3 className="text-white text-2xl font-bold">
                  AI Career Assistant
                </h3>

                <p className="text-green-400">
                  Resume Analysis Complete
                </p>

              </div>

            </div>

            <div className="bg-slate-800 rounded-xl p-6 mb-6">

              <div className="flex justify-between mb-3">
                <span className="text-gray-300">ATS Score</span>
                <span className="text-green-400 font-bold">92%</span>
              </div>

              <div className="w-full bg-slate-700 rounded-full h-3">

                <div className="bg-gradient-to-r from-indigo-500 to-purple-500 h-3 rounded-full w-[92%]"></div>

              </div>

            </div>

            <h4 className="text-white text-xl font-semibold mb-5">
              Skills Detected
            </h4>

            <div className="space-y-4">

              <div className="flex items-center gap-3 text-gray-300">
                <FaCheckCircle className="text-green-400" />
                React.js
              </div>

              <div className="flex items-center gap-3 text-gray-300">
                <FaCheckCircle className="text-green-400" />
                Node.js
              </div>

              <div className="flex items-center gap-3 text-gray-300">
                <FaCheckCircle className="text-green-400" />
                MongoDB
              </div>

              <div className="flex items-center gap-3 text-gray-300">
                <FaFileAlt className="text-indigo-400" />
                Resume Uploaded Successfully
              </div>

            </div>

            <button className="mt-8 w-full bg-gradient-to-r from-indigo-600 to-purple-600 py-4 rounded-xl text-white font-semibold hover:scale-105 transition duration-300">
              View Detailed Report
            </button>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Hero;