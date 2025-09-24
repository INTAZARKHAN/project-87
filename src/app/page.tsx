export default function HomePage() {
  return (
    <div>
      {/* Hero */}
      <section className="h-[500px] flex flex-col items-center justify-center text-center bg-gradient-to-r from-blue-900 to-blue-600 text-white rounded-lg shadow-lg">
        <h1 className="text-5xl font-extrabold mb-4">Human Development Matters</h1>
        <p className="text-lg mb-6">Improving lives through education, health, equality, and progress 🌍</p>
        <a href="/about" className="bg-yellow-400 text-black px-6 py-3 rounded font-bold hover:bg-yellow-300">
          Discover More
        </a>
      </section>

      {/* Quick Sections */}
      <section className="mt-20 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[
          { title: "About", desc: "Understanding human development", link: "/about" },
          { title: "Challenges", desc: "Key global issues faced", link: "/challenges" },
          { title: "Solutions", desc: "How can we improve HD?", link: "/solutions" },
          { title: "Progress", desc: "Achievements worldwide", link: "/progress" },
          { title: "Contact", desc: "Work with us for change", link: "/contact" },
        ].map((item, i) => (
          <div key={i} className="p-6 bg-white border rounded shadow hover:border-blue-600 hover:shadow-lg transition">
            <h3 className="font-bold text-xl mb-2">{item.title}</h3>
            <p className="text-gray-600 mb-4">{item.desc}</p>
            <a href={item.link} className="text-blue-700 font-semibold">Read More →</a>
          </div>
        ))}
      </section>
    </div>
  )
}
