export default function ChallengesPage() {
  const challenges = [
    { title: "Poverty", desc: "Millions lack access to basic needs like food, shelter, and water." },
    { title: "Education Gap", desc: "Inequality in access to quality education between rich and poor nations." },
    { title: "Healthcare Access", desc: "Disparities in healthcare services and life expectancy." },
    { title: "Gender Inequality", desc: "Discrimination reduces opportunities for women and minorities." },
    { title: "Climate & Environment", desc: "Pollution and climate change affecting quality of life." },
  ]

  return (
    <div>
      <h1 className="text-4xl font-bold mb-6">Global Challenges</h1>
      <div className="grid md:grid-cols-2 gap-6">
        {challenges.map((c, i) => (
          <div key={i} className="p-6 bg-white border rounded shadow hover:shadow-lg transition">
            <h3 className="font-bold text-xl mb-2">{c.title}</h3>
            <p className="text-gray-600">{c.desc}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
