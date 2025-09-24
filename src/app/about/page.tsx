export default function AboutPage() {
  return (
    <div>
      <h1 className="text-4xl font-bold mb-6">About Human Development</h1>
      <p className="mb-4">
        Human Development focuses on expanding the richness of human life rather than simply the economy. 
        It includes health, education, equality, opportunities, and sustainability.
      </p>
      <p className="mb-4">
        The Human Development Index (HDI) measures development by combining indicators of life expectancy, education, and income.
      </p>
      <div className="grid md:grid-cols-2 gap-6 mt-6">
        <div className="p-4 border rounded shadow">📈 Economic Growth with Equality</div>
        <div className="p-4 border rounded shadow">🎓 Education for All</div>
        <div className="p-4 border rounded shadow">🩺 Universal Healthcare</div>
        <div className="p-4 border rounded shadow">🌱 Environmental Sustainability</div>
      </div>
    </div>
  )
}
