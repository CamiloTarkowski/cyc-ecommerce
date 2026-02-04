const categories = [
  { id: 1, name: "Uniformes escolares" },
  { id: 2, name: "Buzos" },
  { id: 3, name: "Poleras" },
];

export default function Categories() {
  return (
    <section className="py-16 px-8">
      <h2 className="text-2xl font-bold mb-8 text-center">
        Categorías
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {categories.map((cat) => (
          <div
            key={cat.id}
            className="border rounded-lg p-6 text-center hover:shadow-md transition"
          >
            <h3 className="font-semibold text-lg">{cat.name}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}
