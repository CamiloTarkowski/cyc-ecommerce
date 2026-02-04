const products = [
  {
    id: 1,
    name: "Buzo escolar azul",
    price: 18990,
  },
  {
    id: 2,
    name: "Polera escolar blanca",
    price: 7990,
  },
  {
    id: 3,
    name: "Pantalón escolar gris",
    price: 12990,
  },
];

export default function FeaturedProducts() {
  return (
    <section className="py-16 px-8 bg-gray-50">
      <h2 className="text-2xl text-gray-800 font-bold mb-8 text-center">
        Productos destacados
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {products.map((p) => (
          <div
            key={p.id}
            className="border rounded-lg p-6 bg-white text-green-500"
          >
            <h3 className="font-semibold">{p.name}</h3>
            <p className="mt-2 text-gray-600">
              ${p.price.toLocaleString("es-CL")}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
