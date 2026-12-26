
import { useCompare } from "../hooks/useCompare";

export default function Compare() {
  const { list, removeFromCompare } = useCompare();

  if (list.length === 0) {
    return <p className="text-center py-10">No products selected for comparison.</p>;
  }

  const allSpecs = Array.from(
    new Set(list.flatMap((p) => Object.keys(p.specs)))
  );

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full border-collapse">
        <thead>
          <tr className="bg-gray-200">
            <th className="p-2 text-left">Attribute</th>
            {list.map((p) => (
              <th key={p.id} className="p-2 text-center">
                {p.name}
                <button
                  onClick={() => removeFromCompare(p.id)}
                  className="ml-2 text-red-600 hover:underline"
                >
                  ✕
                </button>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {/* Image Row */}
          <tr>
            <td className="p-2 font-medium">Image</td>
            {list.map((p) => (
              <td key={p.id} className="p-2 text-center">
                <img src={p.image} alt={p.name} className="h-24 mx-auto" />
              </td>
            ))}
          </tr>
          {/* Price Row */}
          <tr className="bg-gray-50">
            <td className="p-2 font-medium">Price</td>
            {list.map((p) => (
              <td key={p.id} className="p-2 text-center">
                ${p.price.toFixed(2)}
              </td>
            ))}
          </tr>
          {/* Dynamic Specs */}
          {allSpecs.map((spec) => (
            <tr key={spec} className={list.indexOf(list[0]) % 2 === 0 ? "bg-gray-50" : ""}>
              <td className="p-2 font-medium">{spec}</td>
              {list.map((p) => (
                <td key={p.id} className="p-2 text-center">
                  {p.specs[spec] || "—"}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
