
import { Link } from "react-router-dom";
import { useCart } from "../hooks/useCart";
import { useCompare } from "../hooks/useCompare";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const { addToCompare, isInCompare } = useCompare();

  return (
    <div className="border rounded-lg overflow-hidden shadow-sm hover:shadow-md transition">
      <Link to={`/product/${product.id}`}>
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-48 object-cover"
        />
      </Link>
      <div className="p-4 flex flex-col justify-between h-48">
        <h3 className="font-semibold text-lg">{product.name}</h3>
        <p className="text-primary font-bold">${product.price.toFixed(2)}</p>
        <div className="mt-2 flex space-x-2">
          <button
            onClick={() => addToCart(product)}
            className="flex-1 bg-primary text-white py-1 rounded hover:bg-primary/80 transition"
          >
            Add to Cart
          </button>
          <button
            onClick={() => addToCompare(product)}
            className={`flex-1 py-1 rounded border ${
              isInCompare(product.id)
                ? "bg-secondary text-white"
                : "bg-white text-secondary"
            } hover:bg-secondary/80 transition`}
          >
            {isInCompare(product.id) ? "In Compare" : "Compare"}
          </button>
        </div>
      </div>
    </div>
  );
}
