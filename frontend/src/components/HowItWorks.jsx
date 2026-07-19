import { FaUpload, FaRobot, FaBullseye, FaRoad } from "react-icons/fa";

function HowItWorks() {
  const steps = [
    {
      icon: <FaUpload className="text-3xl text-indigo-400" />,
      title: "Upload Resume",
      description:
        "Upload your resume in PDF or DOCX format for AI analysis.",
    },
    {
      icon: <FaRobot className="text-3xl text-purple-400" />,
      title: "AI Analysis",
      description:
        "Our AI analyzes your resume, ATS score, strengths, and weaknesses.",
    },
    {
      icon: <FaBullseye className="text-3xl text-pink-400" />,
      title: "Skill Gap Detection",
      description:
        "Identify the missing skills required for your dream job.",
    },
    {
      icon: <FaRoad className="text-3xl text-cyan-400" />,
      title: "Career Roadmap",
      description:
        "Receive a personalized learning roadmap with projects and resources.",
    },
  ];

  return (
   <section className="bg-slate-950 pt-40 pb-32">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-24">

          <p className="text-indigo-400 uppercase tracking-[0.3em] font-semibold">
            HOW IT WORKS
          </p>

          <h2 className="text-5xl md:text-6xl font-bold text-white mt-4">
            Build Your Career in{" "}
            <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
              4 Simple Steps
            </span>
          </h2>

          <p className="text-gray-400 text-xl mt-6 max-w-3xl mx-auto">
            SkillBridge AI helps you improve your resume, identify missing
            skills, and prepare for your dream tech career.
          </p>

        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

          {steps.map((step, index) => (
            <div
              key={index}
              className="relative group bg-slate-900 rounded-3xl border border-slate-800 p-8 hover:border-indigo-500 hover:-translate-y-3 hover:shadow-2xl hover:shadow-indigo-500/20 transition-all duration-300"
            >

              {/* Step Number */}
              <div className="absolute -top-5 left-6 w-10 h-10 rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 flex items-center justify-center text-white font-bold shadow-lg">
                {index + 1}
              </div>

              {/* Icon */}
              <div className="w-16 h-16 rounded-2xl bg-slate-800 flex items-center justify-center mb-6 mt-4 group-hover:bg-indigo-500/10 transition">
                {step.icon}
              </div>

              {/* Title */}
              <h3 className="text-2xl font-bold text-white mb-4">
                {step.title}
              </h3>

              {/* Description */}
              <p className="text-gray-400 leading-8">
                {step.description}
              </p>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default HowItWorks;