export default function ProgressPage() {
  const progress = [
    { title: "Increased Life Expectancy", desc: "Global average life expectancy has risen significantly." },
    { title: "Literacy Growth", desc: "More children enrolled in schools than ever before." },
    { title: "Poverty Reduction", desc: "Extreme poverty has declined worldwide since 1990." },
    { title: "Women Empowerment", desc: "More women in leadership, education, and healthcare." },
  ]

  return (
    <div>
      <h1 className="text-4xl font-bold mb-6">Global Progress</h1>
      <div className="grid md:grid-cols-2 gap-6">
        {progress.map((p, i) => (
          <div key={i} className="p-6 bg-white border rounded shadow hover:shadow-lg transition">
            <h3 className="font-bold text-xl mb-2">{p.title}</h3>
            <p className="text-gray-600">{p.desc}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
