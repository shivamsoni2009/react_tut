export default function ProductCard({ product }) {
  return (
    <div className="border p-3 rounded-xl shadow hover:shadow-lg transition">
      <div className="h-32 bg-gray-200 mb-2"></div>

      <h3 className="font-semibold">{product.title}</h3>
      <p className="text-green-600">₹{product.price}</p>

      <button className="bg-blue-500 text-white px-3 py-1 mt-2 rounded">
        Add to Cart
      </button>
    </div>
  )
}