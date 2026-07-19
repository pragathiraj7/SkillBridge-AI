import { FaFileAlt, FaBullseye, FaRocket } from "react-icons/fa";

function Features() {
  const features = [
    {
      icon: <FaFileAlt className="text-4xl text-indigo-400" />,
      title: "AI Resume Analysis",
      description:
        "Upload your resume and receive AI-powered feedback, ATS score, and personalized suggestions to improve your chances of getting shortlisted.",
    },
    {
      icon: <FaBullseye className="text-4xl text-pink-400" />,
      title: "Skill Gap Detection",
      description:
        "Compare your current skills with industry requirements and identify the technologies you need to learn next.",
    },
    {
      icon: <FaRocket className="text-4xl text-cyan-400" />,
      title: "Career Roadmap",
      description:
        "Receive a personalized learning roadmap with recommended courses, projects, certifications, and interview preparation.",
    },
  ];

  return (
    <section className="w-full bg-slate-900 pt-40 pb-40">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-24">

          <p className="text-indigo-400 font-semibold uppercase tracking-[0.25em] mb-4">
            FEATURES
          </p>

          <h2 className="text-5xl md:text-6xl font-bold text-white">
            Why Choose{" "}
            <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-blue-400 bg-clip-text text-transparent">
              SkillBridge AI?
            </span>
          </h2>

          <p className="mt-8 text-gray-400 text-xl max-w-3xl mx-auto leading-8">
            Everything you need to prepare for your dream tech career in one
            intelligent AI-powered platform.
          </p>

        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

          {features.map((feature, index) => (
            <div
              key={index}
              className="group bg-slate-800 rounded-3xl p-8 border border-slate-700 hover:border-indigo-500 hover:-translate-y-3 hover:shadow-2xl hover:shadow-indigo-500/20 transition-all duration-300"
            >

              {/* Icon */}
              <div className="w-16 h-16 rounded-2xl bg-slate-900 flex items-center justify-center mb-6 group-hover:bg-indigo-500/10 transition">
                {feature.icon}
              </div>

              {/* Title */}
              <h3 className="text-2xl font-semibold text-white mb-5">
                {feature.title}
              </h3>

              {/* Description */}
              <p className="text-gray-400 leading-8">
                {feature.description}
              </p>

              {/* Button */}
              <button className="mt-8 text-indigo-400 font-semibold group-hover:translate-x-2 transition duration-300">
                Learn More →
              </button>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Features;