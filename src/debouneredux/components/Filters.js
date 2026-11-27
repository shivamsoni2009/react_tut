export default function Filters() {
  return (
    <div className="flex gap-3 p-4">
      <button className="border px-3 py-1 rounded">All</button>
      <button className="border px-3 py-1 rounded">Electronics</button>
      <button className="border px-3 py-1 rounded">Clothing</button>
      <button className="border px-3 py-1 rounded">Price &lt; 500</button>
    </div>
  )
}