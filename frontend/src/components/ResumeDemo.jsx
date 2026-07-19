import {
  FaFilePdf,
  FaCheckCircle,
  FaTimesCircle,
  FaArrowRight,
} from "react-icons/fa";

function ResumeDemo() {
  return (
    <section className="bg-slate-900 py-32">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}

        <div className="text-center mb-24">

          <p className="text-indigo-400 uppercase tracking-[0.3em] font-semibold">
            AI RESUME ANALYSIS
          </p>

          <h2 className="text-5xl md:text-6xl font-bold text-white mt-4">
            Get Instant{" "}
            <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
              ATS Feedback
            </span>
          </h2>

          <p className="text-gray-400 text-xl mt-6 max-w-3xl mx-auto">
            Upload your resume and receive an AI-powered report with ATS score,
            strengths, weaknesses and personalized improvement suggestions.
          </p>

        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* LEFT */}

          <div className="bg-slate-800 rounded-3xl border border-slate-700 p-10">

            <div className="flex items-center gap-4">

              <div className="w-16 h-16 rounded-2xl bg-red-500/20 flex items-center justify-center">
                <FaFilePdf className="text-red-400 text-3xl" />
              </div>

              <div>

                <h3 className="text-white text-2xl font-bold">
                  Resume.pdf
                </h3>

                <p className="text-gray-400">
                  Uploaded Successfully
                </p>

              </div>

            </div>

            <div className="mt-10">

              <div className="flex justify-between mb-3">
                <span className="text-gray-300">
                  ATS Score
                </span>

                <span className="text-green-400 font-bold">
                  92%
                </span>

              </div>

              <div className="w-full bg-slate-700 rounded-full h-4">

                <div className="w-[92%] h-4 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500"></div>

              </div>

            </div>

            <button className="mt-10 w-full py-4 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold hover:scale-105 transition">
              Analyze Another Resume
            </button>

          </div>

          {/* RIGHT */}

          <div className="space-y-8">

            <div className="bg-slate-800 rounded-3xl border border-slate-700 p-8">

              <h3 className="text-white text-2xl font-bold mb-6">
                Strengths
              </h3>

              <div className="space-y-4">

                <div className="flex items-center gap-3">
                  <FaCheckCircle className="text-green-400" />
                  <span className="text-gray-300">
                    Excellent Resume Summary
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <FaCheckCircle className="text-green-400" />
                  <span className="text-gray-300">
                    Strong Technical Skills
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <FaCheckCircle className="text-green-400" />
                  <span className="text-gray-300">
                    Relevant Projects Included
                  </span>
                </div>

              </div>

            </div>

            <div className="bg-slate-800 rounded-3xl border border-slate-700 p-8">

              <h3 className="text-white text-2xl font-bold mb-6">
                Improvements
              </h3>

              <div className="space-y-4">
                <section className="bg-slate-900 pt-40 pb-40"></section>

                <div className="flex items-center gap-3">
                  <FaTimesCircle className="text-red-400" />
                  <span className="text-gray-300">
                    Add Docker Skills
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <FaTimesCircle className="text-red-400" />
                  <span className="text-gray-300">
                    Mention AWS Experience
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <FaTimesCircle className="text-red-400" />
                  <span className="text-gray-300">
                    Improve Achievement Metrics
                  </span>
                </div>

              </div>

            </div>

            <button className="flex items-center gap-3 text-indigo-400 font-semibold hover:translate-x-2 transition">
              View Full AI Report
              <FaArrowRight />
            </button>

          </div>

        </div>

      </div>
    </section>
  );
}

export default ResumeDemo;