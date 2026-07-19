function Stats() {
  const stats = [
    { number: "5000+", label: "Students Guided" },
    { number: "95%", label: "Resume Improvement" },
    { number: "50+", label: "Career Paths" },
    { number: "24/7", label: "AI Assistance" },
  ];

  return (
    <section className="py-20 bg-slate-950">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((item, index) => (
            <div
              key={index}
              className="bg-slate-900 border border-slate-800 rounded-2xl p-8 text-center hover:border-indigo-500 transition"
            >
              <h2 className="text-4xl font-bold text-indigo-500">
                {item.number}
              </h2>

              <p className="mt-3 text-gray-400">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Stats;